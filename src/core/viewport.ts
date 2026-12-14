import "server-only";
import type { Viewport } from "next";
import { siteConfig } from "@/config/site";
import { browserColors } from "@/site/template-layout.generated";
import { templateContext } from "./template-context";

const colors = browserColors?.(templateContext) ?? {};
const light = colors.light ?? siteConfig.themeColor;
const dark = colors.dark ?? siteConfig.themeColor;

/**
 * The viewport of every page. The browser's own colour (theme-color) is the
 * author's `site.themeColor`, except in a colour scheme the template paints
 * dark: there it is the template's background, given once per scheme.
 */
export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor:
    light === dark
      ? light
      : [
          { media: "(prefers-color-scheme: light)", color: light },
          { media: "(prefers-color-scheme: dark)", color: dark },
        ],
};
