import "server-only";
import { notFound } from "next/navigation";
import { currentLanguage } from "@/i18n/server";
import { hasRoute } from "@/i18n/site";
import routes from "./routes.json";

// Typed here because a project without hand-authored pages registers none.
const routeDefinitions: { path: string }[] = routes;

/**
 * Each hand-authored route declares its identity; policy decides publication.
 * Hand-authored pages are written in the default language, so they exist only
 * there. Await it as the page's first statement.
 */
export async function requirePublishedRoute(path: string) {
  const route = routeDefinitions.find((item) => item.path === path);
  if (!route) notFound();
  await requireLanguageRoute(path);
}

/** Ends the page as not found when the current language does not publish it. */
export async function requireLanguageRoute(path: string) {
  if (!hasRoute(await currentLanguage(), path)) notFound();
}
