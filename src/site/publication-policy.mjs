import routeDefinitions from "./routes.json" with { type: "json" };

export const HOME_SECTIONS = Object.freeze([
  "home",
  "about",
  "interlude",
  "work",
  "photography",
  "contact",
]);

/** @template {{ sectionId: string | null }} T
 * @param {T[]} navigation
 * @param {{about: boolean, work: boolean, photography: boolean}} features
 * @param {string[] | undefined} [sections]
 * @returns {T[]}
 */
export function resolveNavigation(navigation, features, sections = undefined) {
  return navigation.filter((item) => {
    if (sections && item.sectionId && !sections.includes(item.sectionId))
      return false;
    if (["about", "work", "photography"].includes(item.sectionId))
      return features[item.sectionId];
    return true;
  });
}

/** @param {{ blogRoutes?: string[], pluginRoutes?: string[], definitions?: { path: string }[] }} options */
export function resolvePublishedRoutes({
  blogRoutes = [],
  pluginRoutes = [],
  definitions = routeDefinitions,
} = {}) {
  return [
    ...new Set([
      "/",
      ...definitions.map((route) => route.path),
      ...(blogRoutes.length ? ["/blogs", ...blogRoutes] : []),
      ...pluginRoutes,
    ]),
  ];
}
