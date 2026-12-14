"use client";

import { motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { mobileViewportQuery, useMediaQuery } from "@/hooks/use-media-query";
import { useViewReveal } from "@/hooks/use-view-reveal";
import { scrollToElement, scrollToPosition } from "@/lib/scroll";
import { CharReveal } from "@/components/motion-text";
import {
  sectionChildVariants as childVariant,
  sectionRevealVariants as sectionVariants,
} from "./home/motion-presets";
import { PhotoCard } from "@/components/media/gallery";
import { InstaxCamera } from "@/components/media/instax-camera";
import { useClassicContent } from "./content-provider";

type AboutView = "normal" | "bullets" | "timeline";

const easeOut = [0.22, 1, 0.36, 1] as const;

// Each polaroid rises in on its own as it comes into view, one after
// another, so on a phone the ones further along the strip arrive as they are
// swiped in.
const polaroidVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: index * 0.1, ease: easeOut },
  }),
};

function RevealPolaroid({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reveal = useViewReveal(ref, { rootMargin: "0px" });
  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={polaroidVariants}
      initial={false}
      animate={reveal}
    >
      {children}
    </motion.div>
  );
}

function AlignLeftIcon({ size = 18 }: { size?: number }) {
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
      className="lucide lucide-align-left"
    >
      <line x1="21" x2="3" y1="6" y2="6" />
      <line x1="15" x2="3" y1="12" y2="12" />
      <line x1="17" x2="3" y1="18" y2="18" />
    </svg>
  );
}

function ListIcon({ size = 18 }: { size?: number }) {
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
      className="lucide lucide-list"
    >
      <line x1="8" x2="21" y1="6" y2="6" />
      <line x1="8" x2="21" y1="12" y2="12" />
      <line x1="8" x2="21" y1="18" y2="18" />
      <line x1="3" x2="3.01" y1="6" y2="6" />
      <line x1="3" x2="3.01" y1="12" y2="12" />
      <line x1="3" x2="3.01" y1="18" y2="18" />
    </svg>
  );
}

function CalendarIcon({ size = 18 }: { size?: number }) {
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
      className="lucide lucide-calendar"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

const toggleItems: Array<{
  id: AboutView;
  label: "story" | "tldr" | "timeline";
  icon: (props: { size?: number }) => ReactNode;
}> = [
  { id: "normal", label: "story", icon: AlignLeftIcon },
  { id: "bullets", label: "tldr", icon: ListIcon },
  { id: "timeline", label: "timeline", icon: CalendarIcon },
];

function Toggle({
  value,
  onChange,
  mobile,
}: {
  value: AboutView;
  onChange: (value: AboutView) => void;
  mobile: boolean;
}) {
  const { messages } = useClassicContent();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<AboutView, HTMLButtonElement | null>>({
    normal: null,
    bullets: null,
    timeline: null,
  });
  const [indicator, setIndicator] = useState({ x: 0, width: 0 });

  const measure = useCallback(() => {
    const button = buttonRefs.current[value];
    const container = containerRef.current;
    if (!button || !container) return;
    const buttonRect = button.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    setIndicator({
      x: buttonRect.left - containerRect.left,
      width: buttonRect.width,
    });
  }, [value]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(measure);
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("resize", measure);
      };
    }
    const observer = new ResizeObserver(measure);
    if (containerRef.current) observer.observe(containerRef.current);
    Object.values(buttonRefs.current).forEach((button) => {
      if (button) observer.observe(button);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [mobile, measure]);

  return (
    <div
      ref={containerRef}
      className="about-toggle-container profile-inline-toggle"
      aria-label={messages.aboutView}
    >
      <motion.span
        className="about-toggle-indicator"
        animate={indicator}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 34,
          mass: 0.7,
        }}
      />
      {toggleItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          ref={(element) => {
            buttonRefs.current[id] = element;
          }}
          onClick={() => onChange(id)}
          className={`about-toggle-btn ${value === id ? "active" : ""}`}
          type="button"
        >
          <span className="about-toggle-icon" aria-hidden>
            <Icon size={18} />
          </span>
          <span>
            {mobile && id === "normal" ? messages.storyShort : messages[label]}
          </span>
        </button>
      ))}
    </div>
  );
}

function StoryMuted({
  tldr,
  children,
}: {
  tldr: boolean;
  children: ReactNode;
}) {
  return (
    <span
      style={{
        opacity: tldr ? 0.25 : 1,
        textDecoration: tldr ? "line-through" : "none",
        color: "inherit",
      }}
    >
      {children}
    </span>
  );
}

function StoryStrong({
  tldr,
  children,
}: {
  tldr: boolean;
  children: ReactNode;
}) {
  return (
    <span style={{ opacity: 1, color: tldr ? "#111" : "inherit" }}>
      {children}
    </span>
  );
}

function StoryHighlight({
  tldr,
  children,
}: {
  tldr: boolean;
  children: ReactNode;
}) {
  if (tldr) return <StoryStrong tldr>{children}</StoryStrong>;
  return <span className="highlight-yellow">{children}</span>;
}

function Story({ tldr }: { tldr: boolean }) {
  const { story } = useClassicContent();
  return (
    <div className={`story-content ${tldr ? "is-tldr" : ""}`}>
      {story.map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex}>
          {paragraph.map((segment, segmentIndex) => {
            const key = `${paragraphIndex}-${segmentIndex}`;
            if (segment.tone === "muted") {
              return (
                <StoryMuted key={key} tldr={tldr}>
                  {segment.text}
                </StoryMuted>
              );
            }
            if (segment.tone === "highlight") {
              return (
                <StoryHighlight key={key} tldr={tldr}>
                  {segment.text}
                </StoryHighlight>
              );
            }
            return (
              <StoryStrong key={key} tldr={tldr}>
                {segment.text}
              </StoryStrong>
            );
          })}
        </p>
      ))}
    </div>
  );
}
function ModernTimeline() {
  const { timeline } = useClassicContent();
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="profile-timeline"
    >
      {timeline.map((item, index) => (
        <motion.div
          key={item.year}
          className={`profile-timeline-item ${item.current ? "is-current" : ""}`}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.24,
            delay: index * 0.055,
            ease: easeOut,
          }}
        >
          <span>{item.year}</span>
          <div>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function AboutSection() {
  const { galleryImages, identity, messages, media } = useClassicContent();
  const [view, setView] = useState<AboutView>("normal");
  const mobile = useMediaQuery(mobileViewportQuery, { debounceMs: 150 });
  const sectionRef = useRef<HTMLElement>(null);
  const reveal = useViewReveal(sectionRef, { rootMargin: "-15% 0px" });
  const previousView = useRef(view);

  useEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    const section = sectionRef.current;
    if (!section) return;
    scrollToElement(section, { offset: -100, duration: 1.2 });
  }, [view]);

  return (
    <motion.section
      ref={sectionRef}
      id="about"
      className="profile-about-section"
      variants={sectionVariants}
      initial={false}
      animate={reveal}
    >
      <div className="profile-about-section-inner">
        <div className="profile-about-section-header">
          <h2 className="section-label">
            <CharReveal>{messages.about}</CharReveal>
          </h2>
          <Toggle value={view} onChange={setView} mobile={mobile} />
        </div>
        <div
          className={`profile-about-content${view === "bullets" ? " is-tldr" : ""}`}
        >
          {view === "timeline" ? (
            <ModernTimeline />
          ) : (
            <Story tldr={view === "bullets"} />
          )}
        </div>
      </div>

      <motion.div
        variants={childVariant}
        className="story-gallery"
        // A named region a keyboard can reach and scroll: narrower screens
        // scroll the strip sideways with its scrollbar hidden.
        role="region"
        aria-label={messages.personalPhotos}
        tabIndex={0}
      >
        {galleryImages.map((image, index) => {
          const styles = [
            [-6, 10],
            [5, -15],
            [7, 20],
            [-5, -5],
          ][index % 4];
          return (
            <div
              key={`${image.src}-${index}`}
              className="story-photo-wrapper"
              style={{
                transform: `rotate(${styles[0]}deg) translateY(${styles[1]}px)`,
              }}
            >
              <RevealPolaroid index={index}>
                <PhotoCard image={image} isPolaroid />
              </RevealPolaroid>
            </div>
          );
        })}
      </motion.div>

      <motion.div variants={childVariant} className="life-camera-section">
        <InstaxCamera
          initials={identity.initials}
          messages={media}
          onPrint={() => scrollToPosition(window.scrollY + 420)}
        />
      </motion.div>
    </motion.section>
  );
}
