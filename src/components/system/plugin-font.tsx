// Plugins render outside a template's shell (floating slots, dialogs portalled
// to <body>), so the --fw-font token has to be set on the document. A
// next/font family only exists as a class on the shell, and its generated name
// is not known to a stylesheet, so the template writes it here once.

/** Sets --fw-font (and optionally --fw-heading-font) for the selected
 * template to next/font families, such as
 * `<PluginFont template="tavola" family={sans.style.fontFamily} heading={serif.style.fontFamily} />`. */
export function PluginFont({
  template,
  family,
  heading,
}: {
  template: string;
  family: string;
  heading?: string;
}) {
  const tokens = `--fw-font:${family}${heading ? `;--fw-heading-font:${heading}` : ""}`;
  const css = `:root[data-template=${JSON.stringify(template)}]{${tokens}}`;
  return <style>{css.replaceAll("<", "")}</style>;
}
