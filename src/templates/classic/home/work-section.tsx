"use client";

import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, MessageSquareText } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CharReveal } from "@/components/motion-text";
import { MediaCarousel } from "@/components/media/media-carousel";
import { ScreenRow } from "@/components/media/screen-row";
import { format } from "@/i18n/format";
import { useClassicContent } from "../content-provider";
import { useViewReveal } from "@/hooks/use-view-reveal";
import type {
  SiteProject,
  SiteProjectAction,
  SiteProjectBadge,
  SiteProjectImage,
} from "@/site/schema";
import { sectionChildVariants, sectionRevealVariants } from "./motion-presets";
import { mediaDimensions } from "@/site/media";

// The story box settles in just after it comes into view, on Motion's
// default transition (a quick fade, a lively spring on y), as on the original
// site. Its text rises on its own once well inside the viewport.
const storyVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.2 } },
};

type Preview = {
  src: string;
  x: number;
  y: number;
  maxWidth?: number;
};

// Hover previews follow a mouse. A touch screen fakes mouseenter on a tap and
// never sends the matching leave, which would leave a preview stuck open.
const canHover = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Fetch a card's preview images once the pointer reaches the card, so the
 * preview opens with its image instead of an empty frame. */
function warmPreviews(project: SiteProject) {
  if (!canHover()) return;
  for (const src of [project.story?.image, project.badge?.previewImage]) {
    if (!src) continue;
    const image = new window.Image();
    image.decoding = "async";
    image.src = src;
  }
}

function WorkImage({
  image,
  projectName,
}: {
  image: SiteProjectImage;
  projectName: string;
}) {
  const dimensions = mediaDimensions(image.src);
  const common = {
    alt: image.alt || projectName,
    sizes: "(max-width: 768px) 100vw, 60vw",
  };
  const { props } = getImageProps({ ...common, src: image.src, ...dimensions });
  const mobile = image.mobile
    ? getImageProps({
        ...common,
        src: image.mobile,
        ...mediaDimensions(image.mobile),
      }).props
    : null;
  return (
    <picture>
      {mobile && (
        // An unoptimized image (SVG, or any image in a static export) has no
        // srcSet; its plain src is the only candidate.
        <source
          media="(max-width: 767px)"
          srcSet={mobile.srcSet ?? mobile.src}
          sizes={mobile.srcSet ? mobile.sizes : undefined}
          width={mobile.width}
          height={mobile.height}
        />
      )}
      <img {...props} alt={common.alt} />
    </picture>
  );
}

function BookOpenGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-book-open"
      aria-hidden
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

// Spacing between actions belongs to the `.work-actions` row, not to a link,
// so any number of actions wraps cleanly at every width.
function ActionLink({ action }: { action: SiteProjectAction }) {
  const className =
    action.tone === "accent"
      ? "work-action work-action--accent"
      : "work-action";
  const content = (
    <>
      {action.label}
      {action.icon === "book" ? (
        <BookOpenGlyph size={16} />
      ) : (
        <ArrowUpRight size={16} />
      )}
    </>
  );
  const newTab = action.newTab ?? !action.href.startsWith("/");
  const tabProps = newTab
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} {...tabProps} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={action.href} {...tabProps} className={className}>
      {content}
    </a>
  );
}

function BadgeContent({ badge }: { badge: SiteProjectBadge }) {
  return (
    <>
      <Award size={12} />
      <span>{badge.text}</span>
    </>
  );
}

function ProjectBadge({
  badge,
  onPreview,
  onPreviewEnd,
}: {
  badge: SiteProjectBadge;
  onPreview: (
    event: React.MouseEvent<HTMLElement>,
    badge: SiteProjectBadge,
  ) => void;
  onPreviewEnd: () => void;
}) {
  const className =
    badge.tone === "blue" ? "award-badge-blue" : "award-badge shimmer-badge";
  const previewProps = badge.previewImage
    ? {
        onMouseEnter: (event: React.MouseEvent<HTMLElement>) =>
          onPreview(event, badge),
        onMouseMove: (event: React.MouseEvent<HTMLElement>) =>
          onPreview(event, badge),
        onMouseLeave: onPreviewEnd,
      }
    : {};

  if (badge.href) {
    return (
      <div className="work-badge-row">
        <a
          className={className}
          href={badge.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BadgeContent badge={badge} />
        </a>
      </div>
    );
  }

  return (
    <div
      className={className}
      {...previewProps}
      style={badge.previewImage ? { cursor: "pointer" } : undefined}
    >
      <BadgeContent badge={badge} />
    </div>
  );
}

function StoryBlock({
  project,
  setPreview,
}: {
  project: SiteProject;
  setPreview: React.Dispatch<React.SetStateAction<Preview | null>>;
}) {
  const story = project.story;
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const reveal = useViewReveal(box, { rootMargin: "0px" });
  const textReveal = useViewReveal(text, { rootMargin: "-10%" });
  if (!story) return null;
  const dimensions = mediaDimensions(story.image);
  return (
    <motion.div
      ref={box}
      variants={storyVariants}
      initial={false}
      animate={reveal}
      className="story-time-box"
      style={{
        marginTop: "2rem",
        padding: "1.5rem",
        background: `
          repeating-linear-gradient(
            0deg,
            rgba(0,0,0,.015) 0px,
            rgba(0,0,0,.015) 1px,
            transparent 1px,
            transparent 2px
          ),
          linear-gradient(
            to bottom,
            rgba(255,255,255,.8) 0%,
            rgba(250,248,245,.9) 100%
          )
        `,
        backgroundSize: "100% 4px, 100% 100%",
        border: "1px solid rgba(0,0,0,.08)",
        borderRadius: 12,
        borderLeft: "3px solid rgba(0,0,0,.15)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,.8), 0 1px 2px rgba(0,0,0,.05)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: "1rem",
        }}
      >
        <MessageSquareText size={18} style={{ opacity: 0.7 }} />
        <span
          style={{
            fontWeight: 600,
            fontSize: ".95rem",
            color: "#666",
          }}
        >
          {story.title}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <motion.div
          onMouseEnter={(event) => {
            if (!canHover()) return;
            const rect = event.currentTarget.getBoundingClientRect();
            setPreview({
              src: story.image,
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            });
          }}
          onMouseLeave={() => setPreview(null)}
          onMouseMove={(event) =>
            setPreview((current) =>
              current
                ? { ...current, x: event.clientX, y: event.clientY }
                : current,
            )
          }
          // The width the loaded image gives this box, set up front so the
          // lazy image reserves its height instead of growing the box when it
          // arrives: its own width, at most 400px, plus its 1px border on
          // each side. An SVG that declares only a viewBox has no width of
          // its own and takes the browser's default of 300px.
          style={{
            position: "relative",
            flex: "0 1 auto",
            width:
              Math.min(
                400,
                story.image.endsWith(".svg") ? 300 : dimensions.width,
              ) + 2,
            maxWidth: "100%",
          }}
        >
          <Image
            src={story.image}
            alt={story.imageAlt}
            {...dimensions}
            sizes="(max-width: 768px) 100vw, 400px"
            style={{
              width: "100%",
              height: "auto",
              maxWidth: 400,
              borderRadius: 8,
              border: "1px solid rgba(0,0,0,.1)",
              background: "#fff",
              flexShrink: 0,
              cursor: "zoom-in",
              transition: "transform 0.2s ease",
            }}
          />
        </motion.div>
        <motion.p
          ref={text}
          variants={sectionChildVariants}
          initial={false}
          animate={textReveal}
          style={{
            fontSize: ".95rem",
            lineHeight: 1.6,
            opacity: 0.8,
            flex: 1,
            minWidth: 200,
            margin: 0,
          }}
        >
          {story.body}
        </motion.p>
      </div>
    </motion.div>
  );
}

function ProjectMedia({ project }: { project: SiteProject }) {
  const { messages, media } = useClassicContent();
  if (project.media.kind === "screens") {
    return (
      <ScreenRow
        screens={project.media.screens}
        frame={project.media.frame}
        label={format(messages.projectScreens, { name: project.name })}
        messages={media}
      />
    );
  }
  if (project.media.kind === "carousel") {
    return <MediaCarousel images={project.media.images} messages={media} />;
  }
  return <WorkImage image={project.media.image} projectName={project.name} />;
}

// The hover preview lives in WorkSection state and follows the pointer; without
// memo every card, carousel included, would re-render on each mousemove.
const ProjectCard = memo(function ProjectCard({
  project,
  setPreview,
}: {
  project: SiteProject;
  setPreview: React.Dispatch<React.SetStateAction<Preview | null>>;
}) {
  const previewFrame = useRef<number | null>(null);
  // Each card rises in as it scrolls into view, not all of them with the
  // section heading.
  const card = useRef<HTMLDivElement>(null);
  const reveal = useViewReveal(card);
  const classes = ["work-item"];
  if (project.media.kind === "image") classes.push("responsive-work-image");
  if (project.media.kind === "carousel") classes.push("work-carousel-enabled");
  if (project.media.kind === "screens") classes.push("work-screens-enabled");
  if (project.mobileTreatment === "featured") {
    classes.push("mobile-featured-work", `mobile-work-${project.id}`);
  }

  useEffect(
    () => () => {
      if (previewFrame.current !== null) {
        window.cancelAnimationFrame(previewFrame.current);
      }
    },
    [],
  );

  const common = (description: string) => (
    <p
      style={{
        fontSize: "clamp(1rem,4vw,1.1rem)",
        opacity: 0.8,
        lineHeight: 1.6,
      }}
    >
      {description}
    </p>
  );
  const onPreview = (
    event: React.MouseEvent<HTMLElement>,
    badge: SiteProjectBadge,
  ) => {
    if (!badge.previewImage || !canHover()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const next = {
      src: badge.previewImage,
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.top + rect.height / 2,
      maxWidth: badge.previewMaxWidth,
    };
    if (previewFrame.current !== null) {
      window.cancelAnimationFrame(previewFrame.current);
    }
    previewFrame.current = window.requestAnimationFrame(() => {
      previewFrame.current = null;
      setPreview(next);
    });
  };
  const onPreviewEnd = () => {
    if (previewFrame.current !== null) {
      window.cancelAnimationFrame(previewFrame.current);
      previewFrame.current = null;
    }
    setPreview(null);
  };

  return (
    <motion.div
      ref={card}
      id={`work-${project.id}`}
      variants={sectionChildVariants}
      initial={false}
      animate={reveal}
      className={classes.join(" ")}
      style={{ marginBottom: "6rem" }}
      onPointerEnter={
        project.story || project.badge?.previewImage
          ? () => warmPreviews(project)
          : undefined
      }
    >
      <div className="work-content">
        <div className="work-body">
          <div className="work-image-container">
            <ProjectMedia project={project} />
          </div>
          <div className="work-text-side">
            <span className="work-text-company">
              {project.icon && (
                <Image
                  src={project.icon}
                  alt=""
                  width={24}
                  height={24}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    verticalAlign: "middle",
                  }}
                />
              )}
              {project.name}
            </span>
            <div className="work-meta">{project.date}</div>
            {common(project.description)}
            {project.badge && (
              <ProjectBadge
                badge={project.badge}
                onPreview={onPreview}
                onPreviewEnd={onPreviewEnd}
              />
            )}
            {project.actions?.length ? (
              <div className="work-actions">
                {project.actions.map((action) => (
                  <ActionLink
                    key={`${project.id}-${action.label}`}
                    action={action}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
        {project.story && (
          <StoryBlock project={project} setPreview={setPreview} />
        )}
      </div>
    </motion.div>
  );
});

export function WorkSection() {
  const { projects, messages } = useClassicContent();
  const [preview, setPreview] = useState<Preview | null>(null);

  const inner = useRef<HTMLDivElement>(null);
  const reveal = useViewReveal(inner);

  if (!projects.length) return null;

  return (
    <div className="container">
      <section id="work">
        <motion.div
          ref={inner}
          variants={sectionRevealVariants}
          initial={false}
          animate={reveal}
          className="section-inner"
        >
          <motion.div
            variants={sectionChildVariants}
            style={{ marginBottom: "4rem" }}
          >
            <h2 className="section-label">
              <CharReveal>{messages.work}</CharReveal>
            </h2>
          </motion.div>
          <div className="work-list">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                setPreview={setPreview}
              />
            ))}
          </div>
        </motion.div>
      </section>
      {preview &&
        createPortal(
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              left: preview.x,
              top: preview.y,
              transform: "translate(-50%, -50%)",
              zIndex: 20000,
              pointerEvents: "none",
              maxWidth: "90vw",
              maxHeight: "90vh",
              width: "auto",
              height: "auto",
            }}
          >
            <img
              src={preview.src}
              alt={messages.zoomedPreview}
              style={{
                maxWidth: preview.maxWidth ?? "70vw",
                width: "auto",
                height: "auto",
                maxHeight: preview.maxWidth ? "none" : "80vh",
                borderRadius: 12,
                boxShadow:
                  "0 20px 60px rgba(0,0,0,.3), 0 0 0 1px rgba(0,0,0,.1)",
                background: "#fff",
                border: "1px solid rgba(0,0,0,.1)",
              }}
            />
          </motion.div>,
          document.body,
        )}
    </div>
  );
}
