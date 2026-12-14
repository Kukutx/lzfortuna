#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import {
  extensionWarnings,
  loadCatalog,
  missingProfileBlocks,
  resolveExtensions,
  implementationRoot,
} from "../src/core/extensions.mjs";
import { fillFromSample, readTemplateSample } from "./template-sample.mjs";
import { updateProfile } from "./profile-edit.mjs";
import { prepareContent, checkGeneratedContent } from "./content-build.mjs";
import {
  assertProfilePublicationAllowed,
  loadBranchPolicy,
  resolveBoundaryTarget,
} from "./profile-boundary.mjs";
import { scaffoldBlock, scaffoldTemplate } from "./template-scaffold.mjs";
import { createSite, upgradeSite } from "./site-repo.mjs";
import {
  legacyProfileFiles,
  migrateProfile,
  pendingMigrations,
  renameLegacyProfileFiles,
} from "../src/core/migrations.mjs";
import {
  addLanguage,
  languageStatus,
  publishLanguage,
} from "./language-cli.mjs";
import { PROFILE_FILE } from "../src/core/profile-files.mjs";

const root = implementationRoot;
const args = process.argv.slice(2);
const json = args.includes("--json");
const dryRun = args.includes("--dry-run");
const withSample = args.includes("--sample");
const defaults = args.includes("--defaults");
let options;
let owner;
let tag;
const positional = [];
const help = `FolioWeave: choose a template and plugins for this site.

  npm run folio -- templates                  List the templates; * marks the active one
  npm run folio -- template use <id>          Switch template (--options file.json, --sample, --dry-run)
  npm run folio -- template create <id>       Scaffold a template under src/templates/
  npm run folio -- block create <key>         Scaffold a content block (--template <id> for one template's)
  npm run folio -- plugins                    List the plugins; * marks the enabled ones
  npm run folio -- plugin enable <id>         Enable a plugin (--options file.json, --dry-run)
  npm run folio -- plugin disable <id>        Disable a plugin (--dry-run)
  npm run folio -- languages                  List the site's languages and their translation status
  npm run folio -- language add <locale>      Start a translation (--dry-run)
  npm run folio -- language publish <locale>  Publish a finished translation (--dry-run)
  npm run folio -- doctor                     Check configuration and publication without building
  npm run folio -- upgrade                    Apply pending profile migrations, rebuild generated files (--dry-run)
  npm run folio -- site create <directory>    Start a site repository from a release (--tag vX.Y.Z, --dry-run)
  npm run folio -- site upgrade               Move this site to a newer release (--tag vX.Y.Z, --dry-run)
  npm run folio -- setup                      The guided setup (npm run personalize; --defaults asks nothing)

--json prints templates, plugins, languages and doctor as JSON. --dry-run validates a change
and writes nothing. Template switching retains author content and settings. Stop
the development server before changing extensions; restart it afterward.
`;

/** Close spellings of `input` among `names`, best first: a typo or a prefix. */
function suggest(input, names) {
  const distance = (a, b) => {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let previous = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const current = row[j];
        row[j] = Math.min(
          row[j] + 1,
          row[j - 1] + 1,
          previous + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
        previous = current;
      }
    }
    return row[b.length];
  };
  const limit = Math.max(2, Math.floor(input.length / 3));
  return names
    .map((name) => ({
      name,
      score: name.startsWith(input) ? 0 : distance(input, name),
    }))
    .filter((item) => item.score <= limit)
    .sort((a, b) => a.score - b.score)
    .map((item) => item.name);
}

/** "Unknown template: x. Did you mean y?" with the ids to choose from. */
function unknownId(kind, id, names) {
  const close = suggest(id, names);
  return new Error(
    `Unknown ${kind}: ${id}.${close.length ? ` Did you mean ${close[0]}?` : ""} Available: ${names.join(", ")}.`,
  );
}

try {
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    if (arg === "--options") {
      if (!args[index + 1] || args[index + 1].startsWith("--"))
        throw new Error("--options needs a JSON filename");
      options = args[++index];
    } else if (arg === "--template") {
      if (!args[index + 1] || args[index + 1].startsWith("--"))
        throw new Error("--template needs a template id");
      owner = args[++index];
    } else if (arg === "--tag") {
      if (!args[index + 1] || args[index + 1].startsWith("--"))
        throw new Error("--tag needs a release tag, such as v1.5.3");
      tag = args[++index];
    } else if (["--json", "--dry-run", "--sample", "--defaults"].includes(arg))
      continue;
    else if (arg === "--help" || arg === "-h") positional.unshift("help");
    else if (arg.startsWith("--")) throw new Error(`Unknown option: ${arg}`);
    else positional.push(arg);
  }
  const [command, action, id] = positional;
  if (command === "help") {
    console.log(help);
    process.exit(0);
  }
  if (positional.length > 3)
    throw new Error(`Too many arguments: ${positional.slice(3).join(" ")}`);
  const known = {
    templates: [],
    plugins: [],
    doctor: [],
    setup: [],
    template: ["use", "create"],
    plugin: ["enable", "disable"],
    languages: [],
    language: ["add", "publish"],
    block: ["create"],
    upgrade: [],
    site: ["create", "upgrade"],
  };
  if (command && !Object.hasOwn(known, command)) {
    const close = suggest(command, Object.keys(known));
    throw new Error(
      `Unknown command: ${command}.${close.length ? ` Did you mean ${close[0]}?` : ""}\n\n${help}`,
    );
  }
  if (command && known[command].length) {
    if (!known[command].includes(action))
      throw new Error(
        `${command} needs one of: ${known[command].join(", ")}, as in npm run folio -- ${command} ${known[command][0]} <${{ language: "locale", site: "directory", block: "key" }[command] ?? "id"}>.`,
      );
    if (command === "site" && action === "upgrade") {
      if (id)
        throw new Error(
          "site upgrade takes no argument; pick a release with --tag vX.Y.Z.",
        );
    } else if (!id)
      throw new Error(
        command === "site"
          ? "site create needs a directory, as in npm run folio -- site create ../my-site."
          : command === "block"
            ? "block create needs a block key, as in npm run folio -- block create menu. See docs/CONTENT-BLOCKS.md."
            : `${command} ${action} needs ${{ template: "a template id", plugin: "a plugin id", language: "a locale, such as it-IT" }[command]}. List them with npm run folio -- ${command}s.`,
      );
  } else if (command && action)
    throw new Error(
      `${command} takes no ${action}. See npm run folio -- help.`,
    );
  const edits =
    (command === "upgrade" && !action) ||
    (command === "site" && ["create", "upgrade"].includes(action)) ||
    (command === "template" && action === "use") ||
    (command === "plugin" && ["enable", "disable"].includes(action)) ||
    (command === "language" && ["add", "publish"].includes(action));
  if (dryRun && !edits)
    throw new Error(
      "--dry-run is only supported for upgrade, site create/upgrade, template use, plugin enable/disable and language add/publish",
    );
  if (
    options &&
    !(
      (command === "template" && action === "use") ||
      (command === "plugin" && action === "enable")
    )
  )
    throw new Error(
      "--options is only supported for template use and plugin enable",
    );
  if (owner !== undefined && !(command === "block" && action === "create"))
    throw new Error("--template is only supported for block create");
  if (withSample && !(command === "template" && action === "use"))
    throw new Error("--sample is only supported for template use");
  if (defaults && command !== "setup")
    throw new Error("--defaults is only supported for setup");
  if (tag !== undefined && command !== "site")
    throw new Error("--tag is only supported for site create and site upgrade");
  if (
    json &&
    !["templates", "plugins", "languages", "doctor"].includes(command)
  )
    throw new Error(
      "--json is only supported for templates, plugins, languages and doctor",
    );
  if (!command || command === "help") console.log(help);
  else if (command === "site" && action === "create" && id) {
    const plan = createSite(root, id, { tag, dryRun });
    console.log(
      `${dryRun ? "Would create" : "Created"} ${plan.directory} from FolioWeave ${plan.tag}: main at the tag, ${plan.branches[1]} for the site, upstream ${plan.upstream}.${dryRun ? "" : `\nNext: cd ${plan.directory}, npm ci, npm run folio -- setup, then add the site's own (private) origin and push main and ${plan.branches[1]}. See docs/SITES.md.`}`,
    );
  } else if (command === "site" && action === "upgrade" && !id) {
    const result = upgradeSite(root, { tag, dryRun });
    console.log(
      result.from === result.tag
        ? `Already on FolioWeave ${result.tag}.`
        : dryRun
          ? `Would upgrade from ${result.from ?? "an untagged main"} to ${result.tag}.`
          : `Upgraded main to ${result.tag} and merged it into ${result.branch}.${result.kept.length ? `\nKept the site's own version of ${result.kept.join(", ")}.` : ""}\nNext: npm ci, npm run folio -- upgrade, commit what it changes, npm run check, then the visual comparison (docs/SITES.md).`,
    );
  } else if (command === "setup" && !action) {
    const child = spawnSync(
      process.execPath,
      [
        path.join(root, "scripts/personalize.mjs"),
        ...(defaults ? ["--defaults"] : []),
      ],
      { cwd: root, stdio: "inherit" },
    );
    process.exitCode = child.status ?? 1;
  } else if (
    ["template", "block"].includes(command) &&
    action === "create" &&
    id
  ) {
    if (resolveBoundaryTarget(root) === loadBranchPolicy(root).personalBranch)
      throw new Error(
        `${command === "block" ? "Block" : "Template"} source is shared implementation. Create it on a feature branch from develop, then promote through main before personal.`,
      );
    if (command === "template") {
      await scaffoldTemplate(root, id);
      console.log(
        `Created src/templates/${id}. See docs/TEMPLATES.md for the integration contract.`,
      );
    } else {
      const created = await scaffoldBlock(root, id, owner);
      console.log(
        `Created ${created}/block.json. Describe the content, then run npm run plugins:generate and npm run content:build. See docs/CONTENT-BLOCKS.md.`,
      );
    }
  } else if (command === "languages" && !action) {
    const status = await languageStatus(root);
    if (json) console.log(JSON.stringify(status, null, 2));
    else {
      for (const message of [...status.errors, ...status.warnings])
        console.warn(message);
      for (const entry of status.languages)
        console.log(
          `${entry.default ? "*" : " "} ${entry.locale} /${entry.default ? "" : entry.path} ${entry.label}${entry.draft ? " (draft)" : ""}${entry.default ? " — default language" : ` — ${entry.total} texts, ${entry.missing.length} missing, ${entry.unchanged.length} still worded as in ${status.defaultLocale}`}`,
        );
    }
    if (status.errors.length) process.exitCode = 1;
  } else if (command === "language" && action === "add" && id) {
    const { locale, file } = await addLanguage(root, id, { dryRun });
    console.log(
      dryRun
        ? `${locale} can be added; no files changed.`
        : `Added ${locale} as a draft. Translate ${file} (it starts with the current wording), then run npm run folio -- language publish ${locale}.`,
    );
  } else if (command === "language" && action === "publish" && id) {
    const locale = await publishLanguage(root, id, { dryRun });
    console.log(
      dryRun
        ? `${locale} is ready to publish; no files changed.`
        : `${locale} is published. Rebuild before deployment.`,
    );
  } else {
    if (command === "upgrade" && !action) {
      const legacy = dryRun
        ? legacyProfileFiles(root)
        : renameLegacyProfileFiles(root);
      for (const [from, to] of legacy)
        console.log(`${dryRun ? "Would rename" : "Renamed"} ${from} to ${to}.`);
      if (dryRun && legacy.length) {
        console.log("Run without --dry-run to rename, then upgrade again.");
        process.exit(0);
      }
    }
    const catalog = loadCatalog(root);
    const profile = JSON.parse(
      await fs.readFile(path.join(root, PROFILE_FILE), "utf8"),
    );
    if (["templates", "plugins"].includes(command) && !action) {
      const entries = catalog[command].map((item) => ({
        id: item.id,
        name: item.name,
        version: item.version,
        apiVersion: item.apiVersion,
        warnings: extensionWarnings(item),
        ...(command === "templates"
          ? { category: item.category ?? "personal" }
          : {}),
        active:
          command === "templates"
            ? item.id === (profile.template?.id ?? "classic")
            : Boolean(profile.plugins?.[item.id]?.enabled),
        description: item.description,
      }));
      if (json) console.log(JSON.stringify(entries, null, 2));
      else
        entries.forEach((item) =>
          console.log(
            `${item.active ? "*" : " "} ${item.id} (${item.version}${item.category === "store" ? ", store" : ""}) — ${item.description}${item.warnings.map((warning) => `\n    ! ${warning}`).join("")}`,
          ),
        );
    } else if (command === "upgrade" && !action) {
      const pending = pendingMigrations(profile);
      // Published files are rebuilt either way: after a framework upgrade
      // they follow the new release's content build, not the old one's.
      await updateProfile(
        root,
        (candidate) => migrateProfile(candidate).profile,
        { dryRun },
      );
      if (!pending.length)
        console.log(
          dryRun
            ? "The profile is already current."
            : "The profile is already current; its published files are rebuilt for this release.",
        );
      else {
        console.log(
          `${dryRun ? "Would apply" : "Applied"}:\n${pending.map((item) => `  ${item.id}: ${item.description}`).join("\n")}${dryRun ? "\nNo files changed." : "\nReview the profile diff, then commit it with the regenerated files."}`,
        );
      }
    } else if (command === "doctor" && !action) {
      const resolved = resolveExtensions(profile, catalog);
      assertProfilePublicationAllowed(root, profile);
      const prepared = await prepareContent(root, profile);
      await checkGeneratedContent(prepared, root);
      const report = {
        ok: true,
        template: resolved.template.id,
        plugins: resolved.plugins.map((plugin) => plugin.id),
        routes: prepared.routes.length,
        assets: Object.keys(prepared.media).length,
        // Deprecations in the selected extensions; they still work for now.
        warnings: [
          resolved.template,
          ...resolved.plugins.map((plugin) => plugin.manifest),
        ].flatMap(extensionWarnings),
        notes: resolved.plugins.some((plugin) => plugin.id === "comments")
          ? [
              "Giscus repository access and app installation must be configured on GitHub; doctor validates local configuration only.",
            ]
          : [],
      };
      console.log(
        json
          ? JSON.stringify(report, null, 2)
          : [
              `Configuration and publication are current: template ${report.template}; plugins ${report.plugins.join(", ") || "none"}; ${report.routes} routes and ${report.assets} published assets.`,
              ...report.warnings.map((warning) => `Deprecated: ${warning}`),
              ...report.notes,
            ].join("\n"),
      );
    } else if (
      ((command === "template" && action === "use") ||
        (command === "plugin" && ["enable", "disable"].includes(action))) &&
      id
    ) {
      const values = options
        ? JSON.parse(await fs.readFile(path.resolve(root, options), "utf8"))
        : undefined;
      await updateProfile(
        root,
        (candidate) => {
          if (command === "template") {
            const template = catalog.templates.find((item) => item.id === id);
            if (!template)
              throw unknownId(
                "template",
                id,
                catalog.templates.map((item) => item.id),
              );
            const sample = readTemplateSample(root, id);
            if (withSample) {
              if (!sample) throw new Error(`${template.name} has no sample.`);
              candidate = fillFromSample(candidate, sample, id);
            }
            const missing = missingProfileBlocks(candidate, template);
            if (missing.length && sample)
              throw new Error(
                `${template.name} needs ${missing.join(", ")} in site.json. Add ${missing.length > 1 ? "them" : "it"}, or start from the template's sample content: npm run folio -- template use ${id} --sample`,
              );
            candidate.template = {
              id,
              settings: candidate.template?.settings ?? {},
            };
            if (values !== undefined) candidate.template.settings[id] = values;
          } else {
            if (
              !catalog.plugins.some((item) => item.id === id) &&
              !(action === "disable" && candidate.plugins?.[id])
            )
              throw unknownId(
                "plugin",
                id,
                catalog.plugins.map((item) => item.id),
              );
            candidate.plugins ??= {};
            candidate.plugins[id] = {
              ...candidate.plugins[id],
              enabled: action === "enable",
              ...(values !== undefined ? { options: values } : {}),
            };
          }
          return candidate;
        },
        { dryRun },
      );
      console.log(
        dryRun
          ? "Configuration is valid; no files changed."
          : "Configuration and generated publication updated. Restart development or rebuild before deployment.",
      );
    } else throw new Error(help);
  }
} catch (error) {
  console.error(
    json ? JSON.stringify({ ok: false, error: error.message }) : error.message,
  );
  process.exitCode = 1;
}
