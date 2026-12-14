import generatedProfile from "./config.generated";
import type {
  SiteProfile,
  SiteProject,
} from "./schema";

export const profile: SiteProfile = generatedProfile;

const sourceSite = profile.site;

function twitterHandleFromSocialLinks() {
  const href = sourceSite.socialLinks.find((item) => item.icon === "twitter")?.href;
  if (!href) return "";
  try {
    const handle = new URL(href).pathname.split("/").filter(Boolean)[0];
    return handle ? `@${handle}` : "";
  } catch {
    return "";
  }
}

export const siteConfig = {
  identity: { ...sourceSite.identity, country: sourceSite.location.country },
  // A build for a given host (npm run deploy) sets that host's address.
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || sourceSite.origin,
  themeColor: sourceSite.themeColor,
  copyrightYear: sourceSite.copyrightYear,
  contact: sourceSite.contact,
  social: { twitterHandle: twitterHandleFromSocialLinks() },
  socialLinks: sourceSite.socialLinks,
  navigation: sourceSite.navigation,
  location: sourceSite.location,
  // The schema requires the resume's files whenever the resume is shown.
  resume: {
    ...(sourceSite.resume as NonNullable<typeof sourceSite.resume>),
    enabled: profile.features.resume,
  },
  assets: sourceSite.assets,
  features: profile.features,
};

export const siteCopyright = `© ${siteConfig.copyrightYear} ${siteConfig.identity.name}. All rights reserved.`;

export { contactOf } from "./contact";

export { mailto } from "@/lib/mailto";

export const homeContent = {
  greetings: profile.hero.greetings,
  footerBook: profile.footerBook,
  hero: {
    roleLine: profile.hero.roleLine,
    summary: profile.hero.summary,
  },
  photographyIntro: profile.photography.intro,
};

export const aboutTimeline = profile.about.timeline;
export const aboutStory = profile.about.story;

export const portraitImages = profile.hero.portraits;
export const storyGalleryImages = profile.about.galleryImages;
export const photographyImages = profile.photography.images;

export const workProjects = profile.projects.filter(
  (project): project is SiteProject => project.enabled,
);

export const siteSeo = profile.seo;
export const blogContent = profile.blog;

export type { SiteProject, SiteRichTextSegment } from "./schema";
