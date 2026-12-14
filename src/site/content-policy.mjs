import { implementationRoot } from "../core/extensions.mjs";
import { loadBlocks, withBlockValues } from "../core/blocks.mjs";
import {
  HOME_SECTIONS,
  resolveNavigation,
  resolvePublishedRoutes,
} from "./publication-policy.mjs";

export function localAssetPath(value) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//")
  )
    return null;
  const clean = value.split(/[?#]/)[0];
  // Only a value naming a media file is an asset; other text that happens to
  // start with a slash, such as a price note "/ hg", is not a path at all.
  if (
    !/\.(?:avif|gif|jpe?g|png|webp|svg|ico|pdf|docx|mp4|webm|mp3|m4a|ogg|wav|aac|flac|woff2?)$/i.test(
      clean,
    )
  )
    return null;
  let decoded;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    throw new Error(`Invalid asset path: ${value}`);
  }
  if (
    /[\\\s\x00-\x1f]/.test(decoded) ||
    decoded.split("/").some((part) => part === ".." || part === ".")
  ) {
    throw new Error(`Unsafe asset path: ${value}`);
  }
  return clean;
}

export function collectAssets(value, result = new Set()) {
  if (typeof value === "string") {
    const asset = localAssetPath(value);
    if (asset) result.add(asset);
  } else if (Array.isArray(value))
    value.forEach((item) => collectAssets(item, result));
  else if (value && typeof value === "object")
    Object.values(value).forEach((item) => collectAssets(item, result));
  return result;
}

/** Image URLs and manifest keys must be identical, unambiguous local paths. */
export function requireImagePath(value) {
  const asset = localAssetPath(value);
  if (
    !asset ||
    asset !== value ||
    /[%:]/.test(value) ||
    value.includes("//") ||
    !/\.(?:avif|gif|jpe?g|png|webp|svg)$/i.test(value)
  )
    throw new Error(
      `Image must use a canonical local public path without query or fragment: ${value}`,
    );
  return value;
}

/** The schemes a published link may use, in the profile and in articles alike;
 * the schema's link patterns allow no others (a shop's `tel:` included). */
export const SAFE_LINK_PROTOCOLS = Object.freeze([
  "https:",
  "http:",
  "mailto:",
  "tel:",
]);

export function validateContentLinks(links, publishedRoutes) {
  const routes = new Set(publishedRoutes);
  for (const href of links) {
    if (/[\\\s\x00-\x1f]/.test(href) || href.startsWith("//"))
      throw new Error(`Unsafe content link: ${href}`);
    if (href.startsWith("#")) continue;
    if (href.startsWith("/")) {
      if (!localAssetPath(href) && !routes.has(href.split(/[?#]/)[0]))
        throw new Error(`Content link points to an unpublished route: ${href}`);
    } else {
      const url = new URL(href);
      if (!SAFE_LINK_PROTOCOLS.includes(url.protocol))
        throw new Error(`Unsafe content link protocol: ${url.protocol}`);
    }
  }
}

/** The scheme and host a profile should use for a URL, or null if it has none. */
export function canonicalOrigin(value) {
  if (typeof value !== "string" || !URL.canParse(value)) return null;
  const url = new URL(value);
  return ["https:", "http:"].includes(url.protocol) ? url.origin : null;
}

export const isEmailAddress = (value) =>
  typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Source content is retained; only this view is eligible for publication. */
export function publishedProfile(
  config,
  sections = HOME_SECTIONS,
  blocks = loadBlocks(implementationRoot),
) {
  return {
    ...config,
    ...(config.template
      ? {
          template: {
            id: config.template.id,
            settings: {
              [config.template.id]:
                config.template.settings?.[config.template.id] ?? {},
            },
          },
        }
      : {}),
    ...(config.plugins
      ? {
          plugins: Object.fromEntries(
            Object.entries(config.plugins).filter(
              ([, plugin]) => plugin.enabled,
            ),
          ),
        }
      : {}),
    site: {
      ...config.site,
      resume: config.features.resume
        ? config.site.resume
        : { image: "", pdf: "", downloadName: "" },
      navigation: resolveNavigation(
        config.site.navigation,
        config.features,
        sections,
      ),
    },
    about: config.features.about
      ? config.about
      : { timeline: [], story: [], galleryImages: [] },
    projects: config.features.work
      ? config.projects.filter((project) => project.enabled)
      : [],
    // Blocks only some sites have. A template that needs one requires it of
    // the author; the rest read the block's empty value and never show it.
    ...withBlockValues(config, blocks),
  };
}

export function validatePublicationLinks(
  config,
  blogRoutes = [],
  sections = HOME_SECTIONS,
  definitions,
  blocks = loadBlocks(implementationRoot),
) {
  try {
    new Intl.Locale(config.site.identity.locale);
    new Intl.DateTimeFormat(config.site.identity.locale, {
      timeZone: config.site.location.timeZone,
    });
  } catch {
    throw new Error("Profile locale or time zone is invalid.");
  }
  // Canonical URLs, the sitemap and JSON-LD append paths to the origin, so a
  // trailing slash or path would publish addresses such as `//blogs`.
  const { origin } = config.site;
  const canonical = canonicalOrigin(origin);
  if (canonical !== origin)
    throw new Error(
      `site.origin must be a canonical origin without a path or trailing slash${canonical ? `, such as ${canonical}` : " such as https://example.com"}; received ${origin}`,
    );
  const email = config.site.contact?.email;
  if (email !== undefined && !isEmailAddress(email))
    throw new Error(`site.contact.email is not an email address: ${email}`);
  const ids = config.projects.map((project) => project.id);
  if (new Set(ids).size !== ids.length)
    throw new Error("Project ids must be unique.");
  if (config.about.timeline.filter((item) => item.current).length > 1)
    throw new Error("Only one timeline item can be current.");
  for (const segment of [
    ...(config.hero?.roleLine ?? []),
    ...(config.hero?.summary ?? []),
  ]) {
    const target = segment.brand?.project;
    if (!target) continue;
    const project = config.projects.find((item) => item.id === target);
    if (!project || project.enabled === false)
      throw new Error(
        `Hero brand ${segment.brand.name} links to project "${target}", which is not an enabled project.`,
      );
  }
  const routes = new Set(
    resolvePublishedRoutes({
      blogRoutes,
      definitions,
    }),
  );
  for (const item of resolveNavigation(
    config.site.navigation,
    config.features,
    sections,
  )) {
    if (
      item.sectionId &&
      (!sections.includes(item.sectionId) || item.href !== `#${item.sectionId}`)
    ) {
      throw new Error(
        `Navigation ${item.label} must reference an existing matching section.`,
      );
    }
  }
  const inspect = (value) => {
    if (!value || typeof value !== "object") return;
    if (typeof value.href === "string" && value.href.startsWith("/")) {
      const pathname = value.href.split(/[?#]/)[0];
      if (
        pathname.startsWith("//") ||
        (!localAssetPath(pathname) && !routes.has(pathname))
      ) {
        throw new Error(`Link points to an unpublished route: ${value.href}`);
      }
    } else if (typeof value.href === "string") {
      if (value.href.startsWith("#")) {
        if (!sections.includes(value.href.slice(1)))
          throw new Error(`Unknown section: ${value.href}`);
      } else {
        const url = new URL(value.href);
        if (!SAFE_LINK_PROTOCOLS.includes(url.protocol))
          throw new Error(`Unsafe link protocol: ${url.protocol}`);
      }
    }
    Object.values(value).forEach(inspect);
  };
  inspect(publishedProfile(config, sections, blocks));
}
