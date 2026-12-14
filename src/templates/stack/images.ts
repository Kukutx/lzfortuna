// Pictures at the size they are shown. The profile's pictures are full-size files (a 1024 px logo drawn
// at 16 px, a 2000 px screenshot drawn at 270 px); each one is served through the image optimiser at the
// widths its place on the page needs. Computed on the server and handed to the islands as plain props.

import { getImageProps } from "next/image";

/** What an <img> needs to pick its own file: the fallback and the candidates with the size it is shown at. */
export type Pic = { src: string; srcSet?: string; sizes?: string };

/**
 * `shown` is the CSS width the picture is drawn at: a number for a fixed size (an icon) or a `sizes`
 * list for one that follows the layout. Files outside the site (an https cover) are left as they are,
 * and so are SVGs and static exports, which the optimiser does not serve.
 */
export function pic(src: string, shown: number | string): Pic {
  if (!src.startsWith("/") || src.startsWith("//")) return { src };
  const { props } =
    typeof shown === "number"
      ? getImageProps({ src, alt: "", width: shown, height: shown })
      : // the intrinsic size only fills the <img>'s attributes, which are not used: the candidates come from `sizes`
        getImageProps({ src, alt: "", width: 1, height: 1, sizes: shown });
  return {
    src: props.src,
    ...(props.srcSet ? { srcSet: props.srcSet } : {}),
    ...(props.srcSet && props.sizes ? { sizes: props.sizes } : {}),
  };
}
