import { Fragment } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogCardList } from "@/components/blog/blog-card-list";
import { BlogTags } from "@/components/blog/blog-tags";
import { BlogSearch } from "@/components/blog/blog-search";
import { blogSearchDocuments } from "@/blog/search";
import type { BlogPostSummary } from "@/blog/types";
import type { TemplateContext, BlogTagView as TagView } from "@/extension";
import "@/styles/blogs.css";

function Copyright({ context }: { context: TemplateContext }) {
  return (
    <footer className="writing-footer">
      <p>
        © {context.site.copyrightYear} {context.site.identity.name}. All rights
        reserved.
      </p>
    </footer>
  );
}

export function BlogIndexView({
  posts,
  context,
}: {
  posts: BlogPostSummary[];
  context: TemplateContext;
}) {
  const blog = context.writing;
  return (
    <div className="writing-container">
      <main className="writing-main">
        <header className="writing-header writing-header-stack">
          {/* Not prefetched: the home page's code and styles would more
              than double what the index loads, for a link few readers use. */}
          <Link href="/" className="back-link" prefetch={false}>
            <ArrowLeft size={18} aria-hidden /> Home
          </Link>
          <div>
            <h1 className="writing-title">{blog.heading ?? blog.title}</h1>
            <p className="writing-subtitle">
              {blog.intro?.length
                ? blog.intro.map((segment, index) =>
                    segment.tone === "highlight" ? (
                      <span className="highlight-yellow" key={index}>
                        {segment.text}
                      </span>
                    ) : (
                      <Fragment key={index}>{segment.text}</Fragment>
                    ),
                  )
                : blog.description}
            </p>
          </div>
        </header>
        <div className="writing-list-container">
          <BlogCardList posts={posts} />
        </div>
      </main>
      <Copyright context={context} />
      <BlogSearch
        posts={blogSearchDocuments(posts)}
        locale={context.site.identity.locale}
      />
    </div>
  );
}

export function BlogTagView({
  tag,
  context,
}: {
  tag: TagView;
  context: TemplateContext;
}) {
  return (
    <div className="writing-container">
      <main className="writing-main">
        <header className="writing-header writing-header-stack">
          <Link href="/blogs" className="back-link">
            <ArrowLeft size={18} aria-hidden /> All posts
          </Link>
          <h1 className="writing-title">{tag.label}</h1>
          <p className="writing-subtitle">
            {tag.posts.length} {tag.posts.length === 1 ? "post" : "posts"}{" "}
            tagged
          </p>
          <BlogTags
            tags={tag.labels}
            current={tag.label}
            className="blog-tag-browser"
            label="All tags"
          />
        </header>
        <div className="writing-list-container">
          <BlogCardList posts={tag.posts} />
        </div>
      </main>
      <Copyright context={context} />
    </div>
  );
}
