import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { MarkdownBlogPost } from "@/blog/types";
import { mediaDimensions } from "@/site/media";
import { rehypeHeadingIds } from "./heading-ids";

/** An element's props without the syntax-tree `node` react-markdown adds;
 * spread onto the DOM it would render as node="[object Object]". */
function domProps<T extends { node?: unknown }>(props: T): Omit<T, "node"> {
  const rest = { ...props };
  delete rest.node;
  return rest;
}

const semanticComponents: Components = {
  a({ href, children, ...props }) {
    const external = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a
        {...domProps(props)}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  // A GitHub task list's checkbox shows a state and does nothing, so it says
  // which state it is instead of going unnamed.
  input({ type, checked, ...props }) {
    if (type !== "checkbox") return <input {...domProps(props)} type={type} />;
    return (
      <input
        {...domProps(props)}
        type="checkbox"
        checked={checked}
        disabled
        aria-label={checked ? "Done" : "Not done"}
      />
    );
  },
  // A code block wider than the column scrolls sideways, so the keyboard can
  // reach it and scroll it too. A template's own `pre` replaces this one.
  pre(props) {
    return <pre {...domProps(props)} tabIndex={0} />;
  },
  img({ src, alt, ...props }) {
    if (typeof src !== "string") return null;
    return (
      <img
        {...domProps(props)}
        src={src}
        {...mediaDimensions(src)}
        alt={alt ?? ""}
        loading="lazy"
        decoding="async"
        className="markdown-blog-image"
      />
    );
  },
};

/** Shared content semantics; templates supply presentation without importing a theme. */
export function ArticleBody({
  post,
  components,
}: {
  post: MarkdownBlogPost;
  components?: Pick<Components, "pre" | "code" | "table">;
}) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[[rehypeHeadingIds, post.headings]]}
      components={{ ...semanticComponents, ...components }}
    >
      {post.content}
    </ReactMarkdown>
  );
}
