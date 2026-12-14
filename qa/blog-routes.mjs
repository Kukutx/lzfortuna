import fs from "node:fs";
import path from "node:path";
import { loadQaProfile } from "./profile.mjs";
import { fileURLToPath } from "node:url";
import {
  loadMarkdownBlogPosts,
  normalizeCustomBlogPosts,
  publishedCustomBlogPosts,
  publishedMarkdownBlogPosts,
} from "../src/blog/content-core.mjs";
import { resolvePublishedRoutes } from "../src/site/publication-policy.mjs";
import { taxonomyRoutes } from "../src/blog/taxonomy.mjs";
import { qaTemplate } from "./template.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogsDir = path.join(root, "content", "blogs");
const customPostsPaths = [path.join(root, "src", "blog", "custom-posts.json")];

function loadBlogRoutes() {
  const customPosts = normalizeCustomBlogPosts(
    customPostsPaths.flatMap((file) => JSON.parse(fs.readFileSync(file, "utf8"))),
  );
  const markdown = publishedMarkdownBlogPosts(
    loadMarkdownBlogPosts({
      blogsDir,
      reservedSlugs: customPosts.map((post) => post.slug),
    }).posts,
  );
  const custom = publishedCustomBlogPosts(customPosts);
  return {
    markdown: markdown.map((post) => post.href).sort(),
    custom: custom.map((post) => post.href).sort(),
    derived: taxonomyRoutes([...markdown, ...custom]),
  };
}

async function publishedBlogRoutes() {
  const { markdown, custom, derived } = loadBlogRoutes();
  return [...new Set([...markdown, ...custom, ...derived])].sort();
}

/** Every page the site publishes, the selected template's own pages included. */
export async function publicationRoutes() {
  const profile = loadQaProfile();
  const blogRoutes = await publishedBlogRoutes();
  const routes = resolvePublishedRoutes({ blogRoutes });
  const templateRoutes = qaTemplate(profile).pages.map((page) => page.href);
  return [...new Set([...routes, ...templateRoutes])];
}

/** Pages the site must answer with 404: the blog index of a site without posts. */
export async function unpublishedRoutes() {
  return (await publishedBlogRoutes()).length ? [] : ["/blogs"];
}
