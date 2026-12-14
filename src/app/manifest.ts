import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { siteSeo } from "@/site";

/** Built once from the profile, so static hosts can serve it as a file. */
export const dynamic = "force-static";

/** Every extension the schema allows for an icon (`localIcon`). */
const iconTypes: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  ico: "image/x-icon",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
};

function mediaType(src: string) {
  return (
    iconTypes[src.slice(src.lastIndexOf(".") + 1).toLowerCase()] ?? "image/png"
  );
}

export default function manifest(): MetadataRoute.Manifest {
  const { identity, themeColor, assets } = siteConfig;
  return {
    name: `${identity.name} Portfolio`,
    short_name: identity.name,
    description: siteSeo.description,
    start_url: "/",
    display: "standalone",
    background_color: themeColor,
    theme_color: themeColor,
    icons: [
      {
        src: assets.appleTouchIcon,
        sizes: assets.appleTouchIcon.endsWith(".svg") ? "any" : "180x180",
        type: mediaType(assets.appleTouchIcon),
      },
      {
        src: assets.icon,
        sizes: "any",
        type: mediaType(assets.icon),
      },
    ],
  };
}
