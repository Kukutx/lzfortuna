import fs from "node:fs/promises";
import path from "node:path";
import {
  prepareContent,
  publishContent,
  assertProjectPublicationAllowed,
} from "./content-build.mjs";
import {
  assertProjectLease,
  readOptional,
  withProjectWriteLock,
} from "./project-lock.mjs";
import { PROFILE_FILE } from "../src/core/profile-files.mjs";

/** Validate first; failed publication restores exactly the prior author config. */
export async function updateProfile(
  root,
  transform,
  { dryRun = false, expectedSource, publicationOptions, lease } = {},
) {
  const update = async (lease) => {
    assertProjectLease(root, lease);
    const filename = path.join(root, PROFILE_FILE);
    const previous = await fs.readFile(filename, "utf8");
    if (expectedSource !== undefined && previous !== expectedSource)
      throw new Error(
        "The profile changed while configuring it. Retry with the current file.",
      );
    const candidate = await transform(JSON.parse(previous));
    const prepared = await prepareContent(root, candidate);
    assertProjectPublicationAllowed(prepared, root, publicationOptions);
    if (dryRun) return { candidate, prepared };
    if ((await fs.readFile(filename, "utf8")) !== previous)
      throw new Error(
        "The profile changed while configuring it. Retry with the current file.",
      );
    const next = JSON.stringify(candidate, null, 2) + "\n";
    const journal = path.join(root, ".generated/profile-update.json");
    const staged = path.join(root, ".generated/profile-next.json");
    await fs.writeFile(journal, JSON.stringify({ previous, next }, null, 2), {
      flag: "wx",
    });
    try {
      await fs.writeFile(staged, next);
      if ((await fs.readFile(filename, "utf8")) !== previous)
        throw new Error(
          "The profile changed while configuring it. Retry with the current file.",
        );
      await fs.rename(staged, filename);
      await publishContent(prepared, root, {
        ...publicationOptions,
        lease,
        profileSource: next,
      });
    } catch (error) {
      // Never overwrite an author's concurrent edit during rollback.
      if ((await readOptional(filename)) === next) {
        await fs.writeFile(staged, previous);
        await fs.rename(staged, filename);
      }
      await fs.rm(staged, { force: true });
      await fs.unlink(journal);
      throw error;
    }
    await fs.unlink(journal);
    return { candidate, prepared };
  };
  return lease ? update(lease) : withProjectWriteLock(root, update);
}

/** Top-level profile keys that Studio edits elsewhere or never edits. */
export const RESERVED_BLOCKS = ["$schema", "template", "plugins"];

/** The content blocks an author can edit on their own, in profile order. */
export function editableBlocks(profile) {
  return Object.keys(profile).filter((key) => !RESERVED_BLOCKS.includes(key));
}

/**
 * Replace (or, with `remove`, delete) one top-level block. Validation of the
 * result belongs to the content pipeline; this only guards the key itself.
 */
export function replaceBlock(profile, key, value, { remove = false } = {}) {
  if (typeof key !== "string" || !/^[A-Za-z][A-Za-z0-9]*$/.test(key))
    throw new Error(`Not a profile block: ${key}`);
  if (RESERVED_BLOCKS.includes(key))
    throw new Error(`${key} is changed through templates and plugins.`);
  const next = structuredClone(profile);
  if (remove) delete next[key];
  else {
    if (value === undefined) throw new Error(`No value for ${key}.`);
    next[key] = structuredClone(value);
  }
  return next;
}

/** Schema errors arrive as a JSON list; give the author one line per problem. */
export function readableError(message) {
  const list = message.match(/^Invalid site profile: (\[.*\])$/s)?.[1];
  if (!list) return message;
  try {
    return JSON.parse(list)
      .map((item) => {
        const where =
          item.instancePath.slice(1).replaceAll("/", " › ") || "profile";
        const extra = item.params?.additionalProperty
          ? ` (${item.params.additionalProperty})`
          : item.params?.allowedValues
            ? ` (${item.params.allowedValues.join(", ")})`
            : "";
        return `${where}: ${item.message}${extra}`;
      })
      .join("\n");
  } catch {
    return message;
  }
}
