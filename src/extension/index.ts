/**
 * The public extension API: what a template or a plugin may rely on across
 * FolioWeave releases. Templates and plugins import contract types from here,
 * and the client services from the modules beside this file:
 *
 * - `@/extension/consent`: a visitor's consent, read by any plugin
 * - `@/extension/analytics`: `trackEvent` for meaningful actions
 * - `@/extension/floating-surfaces`: positions floating plugin controls
 *
 * Changes follow docs/EXTENSION-API.md: additions keep the API version, a
 * removal or an incompatible change needs a new one, and anything that goes
 * is deprecated first. `qa/extension-api.json` records this surface; the
 * contract test fails when it changes without that record changing too.
 */
import type { ComponentProps } from "react";
import points from "@/core/extension-points.json";
import type {
  TemplateContext,
  TemplateModule,
  TemplatePageModule,
} from "@/core/contracts";

/** The extension API version this FolioWeave implements: the `apiVersion` a
 * new manifest declares. */
export const EXTENSION_API_VERSION: number = points.api.version;
/** The oldest `apiVersion` this FolioWeave still loads, with a warning. */
export const OLDEST_EXTENSION_API_VERSION: number = points.api.oldestSupported;

export type {
  BlogTagView,
  BrowserColors,
  PluginCapabilities,
  PluginContext,
  PluginLocation,
  PluginPageLink,
  PluginPageProps,
  PluginProps,
  PluginSite,
  PluginSlotName,
  StoreView,
  TemplateContext,
  TemplateModule,
  TemplatePageModule,
} from "@/core/contracts";
export type { BlogPostSummary, MarkdownBlogPost } from "@/blog/types";
export type { ContentBlocks } from "@/site/schema";
export type { SiteLanguage } from "@/i18n/site";

/** The entries of a TemplateModule that are views (components); the
 * others, such as `browserColors`, are helpers of the Layout entry. */
export type TemplateView = Exclude<keyof TemplateModule, "browserColors">;

/** The props each template view receives, by entry name. */
export type TemplateViewProps<View extends TemplateView> = ComponentProps<
  NonNullable<TemplateModule[View]>
>;
export type LayoutProps = TemplateViewProps<"Layout">;
export type HomeProps = TemplateViewProps<"Home">;
export type BlogIndexProps = TemplateViewProps<"BlogIndex">;
export type BlogPostProps = TemplateViewProps<"BlogPost">;
export type BlogTagProps = TemplateViewProps<"BlogTag">;
export type NotFoundProps = TemplateViewProps<"NotFound">;
/** The props of a page a template adds under `pages` in its manifest. */
export type TemplatePageProps = { context: TemplateContext };
/** A template page's metadata, from `describe(context)`. */
export type TemplatePageDescription = ReturnType<
  TemplatePageModule["describe"]
>;
