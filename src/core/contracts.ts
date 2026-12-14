import type { ComponentType, ReactNode } from "react";
import type { BlogPostSummary, MarkdownBlogPost } from "@/blog/types";
import type { ContentBlocks, SiteProfile } from "@/site/schema";
import type { SiteLanguage } from "@/i18n/site";
import type points from "./extension-points.json";
import type { Day } from "@/lib/opening-hours/days";

export type PluginSlotName = keyof typeof points.slots;
/** A page or an action an enabled plugin contributes, as menus show it. An
 * action's href is `#<hash>`: the plugin opens in place on that hash. */
export type PluginPageLink = {
  id: string;
  kind: "page" | "action";
  path: string;
  href: string;
  title: string;
  description?: string;
  /** Rendered on the server from the plugin's icon component. */
  icon?: ReactNode;
};
/** A business location as plugins read it: the profile's `store.locations`
 * entry, without presentation-only fields. */
export type PluginLocation = {
  id: string;
  name: string;
  /** The name maps know it by, when it differs. */
  mapName?: string;
  street?: string;
  postalCode?: string;
  city: string;
  region?: string;
  /** ISO 3166-1 alpha-2, such as IT. */
  country?: string;
  phone?: string;
  primary?: boolean;
  /** Opening hours as visitors read them. */
  hours?: string;
  openingHours?: { days: Day[]; opens: string; closes: string }[];
};
/** Public facts about the site that plugins may read instead of repeating
 * them in their options: one source for names, contacts, places and hours. */
export type PluginSite = {
  name: string;
  origin: string;
  locale: string;
  /** IANA time zone the opening hours are written in. */
  timeZone: string;
  contact: {
    email?: string;
    phone?: string;
    displayPhone?: string;
    whatsapp?: string;
  };
  /** Empty for a site without a store block. */
  locations: PluginLocation[];
};
/** What enabled plugins provide to each other, decided at build time. */
export type PluginCapabilities = {
  /** A consent manager is enabled: plugins that need a visitor's consent ask
   * it (src/extension/consent.ts) rather than deciding on their own. */
  consent: boolean;
};
export type PluginContext = {
  locale: string;
  article?: { id: string; title: string; href: string };
  /** Pages of enabled plugins; site-wide slots receive them for navigation. */
  pages?: PluginPageLink[];
  /** The slot the plugin is mounted in; absent on a plugin's own page. */
  slot?: PluginSlotName;
  /** Public site facts; present wherever the core renders plugins. */
  site?: PluginSite;
  capabilities?: PluginCapabilities;
};
export type PluginSlotProps = { name: PluginSlotName; context: PluginContext };
export type PluginProps<Options> = { options: Options; context: PluginContext };
/** A plugin page fills the content area under the template's layout. */
export type PluginPageProps<Options> = PluginProps<Options>;
export type PluginPageEntry = Omit<PluginPageLink, "icon" | "kind"> & {
  name: string;
  // Options are validated against the manifest before generation.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Page: ComponentType<PluginPageProps<any>>;
  options: Readonly<Record<string, unknown>>;
};

/** The store block as templates read it; without one, there are no locations. */
export type StoreView = ContentBlocks["store"];

/** Content is independent of a template's DOM, navigation geometry and effects. */
export type TemplateContext = {
  site: SiteProfile["site"];
  introduction: SiteProfile["hero"];
  biography: SiteProfile["about"];
  projects: SiteProfile["projects"];
  /** Shorthand for blocks.photography. */
  photography: ContentBlocks["photography"];
  writing: SiteProfile["blog"];
  features: SiteProfile["features"];
  /** Every content block: the author's value, or the block's empty value
   * when the profile has none. A template requires the blocks it cannot do
   * without in its manifest. */
  blocks: ContentBlocks;
  /** Shorthand for blocks.store: templates that render it require it,
   * others see no locations. */
  store: StoreView;
  /** Shorthand for blocks.footerBook; empty strings when the author has none. */
  closingQuote: ContentBlocks["footerBook"];
  /** Pages and actions of the enabled plugins, as menus list them. An action
   * link (`kind: "action"`, `href: "#<hash>"`) opens what the plugin offers,
   * such as a booking form, from anywhere on the site. */
  pluginLinks: readonly PluginPageLink[];
  options: Readonly<Record<string, unknown>>;
  capabilities: { writing: boolean };
  /** The language of the page; its text above is already in that language. */
  language: SiteLanguage & { default: boolean };
  /** Every published language, the default first. */
  languages: readonly SiteLanguage[];
};
export type BlogTagView = {
  label: string;
  posts: BlogPostSummary[];
  labels: string[];
};
/** The browser's own colour (theme-color) in each colour scheme, as a CSS
 * colour. A template's Layout entry may export `browserColors(context)`
 * returning the colours of the schemes it paints dark; a scheme it leaves
 * out uses the author's `site.themeColor`. */
export type BrowserColors = { light?: string; dark?: string };
export type TemplateModule = {
  Layout: ComponentType<{
    children: ReactNode;
    context: TemplateContext;
    /** `languages` is the language menu, or nothing on a one-language site.
     * `top` goes above the header, in the page's flow, for templates that
     * list `site.top` among their slots. */
    slots: {
      top: ReactNode;
      footer: ReactNode;
      floating: ReactNode;
      languages: ReactNode;
    };
  }>;
  Home: ComponentType<{ context: TemplateContext }>;
  BlogIndex: ComponentType<{
    posts: BlogPostSummary[];
    context: TemplateContext;
  }>;
  BlogPost: ComponentType<{
    post: MarkdownBlogPost;
    afterArticle: ReactNode;
    context: TemplateContext;
  }>;
  BlogTag: ComponentType<{ tag: BlogTagView; context: TemplateContext }>;
  /** Optional; the core's own 404 page is used when a template has none. */
  NotFound?: ComponentType<{ context: TemplateContext }>;
  /** Optional, a named export of the Layout entry (see BrowserColors). */
  browserColors?: (context: TemplateContext) => BrowserColors;
};
/** A page module a template adds under `pages` in its manifest. */
export type TemplatePageModule = {
  default: ComponentType<{ context: TemplateContext }>;
  describe: (context: TemplateContext) => { title: string; description?: string };
};
export type TemplatePageEntry = {
  id: string;
  path: string;
  href: string;
  Page: TemplatePageModule["default"];
  describe: TemplatePageModule["describe"];
};
