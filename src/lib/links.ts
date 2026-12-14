/** Link attributes for an href: web addresses open in a new tab without
 * handing it this page; tel:, mailto:, hashes and site paths stay as they are. */
export function external(href: string) {
  return /^https?:\/\//.test(href)
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {};
}
