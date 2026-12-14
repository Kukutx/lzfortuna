import { getImageProps } from "next/image";
import { notFound } from "next/navigation";
import type { TemplateContext } from "@/extension";
import { mediaDimensions } from "@/site/media";
import { photographs, pondLabels } from "./data";
import { Shell } from "./shell";
import s from "./pond.module.css";

function size(src: string) {
  try {
    return mediaDimensions(src);
  } catch {
    return null;
  }
}

// The width each photograph is shown at, from the grid in pond.module.css (.column, .photos): three columns of
// 260 px or more in a column of at most 1186 px less its padding, then two, then one.
const SIZES = "(min-width: 1186px) 364px, (min-width: 876px) calc(33.4vw - 32px), (min-width: 576px) calc(50vw - 28px), calc(100vw - 32px)";

/** The photographs, with the profile's photography intro over them. Each comes at the size it is shown at; only
 *  the first is fetched at once (and the only one a visit elsewhere prefetches), the rest as they near the screen. */
export default function GalleryPage({ context }: { context: TemplateContext }) {
  const images = photographs(context);
  if (!images.length) notFound();
  const intro = context.photography?.intro?.trim();
  return (
    <Shell context={context} current="gallery">
      <h1 className={s.title}>{pondLabels(context).gallery}</h1>
      {intro && <p className={s.lead}>{intro}</p>}
      <ul className={s.photos}>
        {images.map((image, i) => {
          const dimensions = size(image.src);
          const first = i === 0;
          const img = dimensions
            ? getImageProps({
                src: image.src,
                alt: image.alt,
                ...dimensions,
                sizes: SIZES,
                loading: first ? "eager" : "lazy",
                fetchPriority: first ? "high" : undefined,
              }).props
            : { src: image.src, alt: image.alt, loading: first ? ("eager" as const) : ("lazy" as const), decoding: "async" as const };
          return (
            <li key={image.src}>
              <figure className={s.photo}>
                <img {...img} alt={image.alt} />
              </figure>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

export function describe(context: TemplateContext) {
  return {
    title: pondLabels(context).gallery,
    description: context.photography?.intro || undefined,
  };
}
