"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useViewportActivity } from "@/hooks/use-viewport-activity";
import {
  useMobileViewport,
  usePrefersReducedMotion,
} from "@/hooks/use-media-query";
import { mediaDimensions } from "@/site/media";
import type { SiteProjectCarouselImage } from "@/site/schema";
import { format } from "@/i18n/format";
import type { MediaMessages } from "./messages";
import "./media-carousel.css";

const MotionImage = motion.create(Image);

/**
 * The frame takes the first slide's own shape, so artwork of any proportion
 * fills it without bars; on a phone, the shape of its mobile art when it has
 * one. Both ratios go to CSS, so the server already lays the frame out at its
 * final size. Images outside the publication manifest (fixtures) keep the
 * stylesheet's ratio.
 */
function slideRatio(src: string): string | undefined {
  try {
    const { width, height } = mediaDimensions(src);
    return `${width} / ${height}`;
  } catch {
    return undefined;
  }
}

type CarouselProps = {
  images: readonly SiteProjectCarouselImage[];
  messages: Pick<MediaMessages, "previousImage" | "nextImage" | "goToSlide">;
};

export function MediaCarousel({ images, messages }: CarouselProps) {
  // Mount the observed root with its hooks. Empty-to-populated updates must not
  // leave an observer permanently attached to an absent element.
  return images.length ? (
    <CarouselContent images={images} messages={messages} />
  ) : null;
}

function CarouselContent({ images, messages }: CarouselProps) {
  // Phones show a slide's mobile art when it has some.
  const mobile = useMobileViewport();
  const slides = images.map((slide) => ({
    src: mobile ? (slide.mobile ?? slide.src) : slide.src,
    alt: slide.alt,
  }));
  const rootRef = useRef<HTMLDivElement>(null);
  const active = useViewportActivity(rootRef, "300px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const [focused, setFocused] = useState(false);
  const [index, setIndex] = useState(0),
    [direction, setDirection] = useState(1),
    [hover, setHover] = useState(false);
  // Once the visitor moves the slides themselves, the carousel stops turning
  // on its own (WCAG 2.2.2): hover and focus only pause it while they last.
  const [held, setHeld] = useState(false);
  const next = useCallback(() => {
    setDirection(1);
    setIndex((value) => (value + 1) % slides.length);
  }, [slides.length]);
  const prev = () => {
    setDirection(-1);
    setIndex((value) => (value - 1 + slides.length) % slides.length);
  };
  const rotating =
    !held &&
    !hover &&
    !focused &&
    active &&
    !reducedMotion &&
    slides.length > 1;
  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(next, 3000);
    return () => window.clearInterval(id);
  }, [rotating, next]);
  const currentIndex = index % slides.length;
  const frame = {
    "--frame-ratio": slideRatio(images[0].src),
    "--frame-ratio-mobile": images[0].mobile
      ? slideRatio(images[0].mobile)
      : undefined,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className="media-carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <div
        className="media-carousel-container"
        style={frame}
        // A slide the visitor chose is read out; one that turns by itself is not.
        aria-live={rotating ? "off" : "polite"}
      >
        <AnimatePresence initial={false} custom={direction}>
          <MotionImage
            key={currentIndex}
            src={slides[currentIndex].src}
            alt={slides[currentIndex].alt}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            custom={direction}
            initial={{ x: direction > 0 ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: direction > 0 ? "-100%" : "100%" }}
            transition={{
              x: {
                type: "tween",
                duration: reducedMotion ? 0 : 0.4,
                ease: "easeInOut",
              },
            }}
            className="media-carousel-image"
            draggable={false}
          />
        </AnimatePresence>
        <button
          type="button"
          hidden={slides.length < 2}
          className="media-carousel-btn media-carousel-btn-prev"
          onClick={() => {
            setHeld(true);
            prev();
          }}
          aria-label={messages.previousImage}
        >
          <ChevronLeft size={24} />
        </button>
        <button
          type="button"
          hidden={slides.length < 2}
          className="media-carousel-btn media-carousel-btn-next"
          onClick={() => {
            setHeld(true);
            next();
          }}
          aria-label={messages.nextImage}
        >
          <ChevronRight size={24} />
        </button>
        <div className="media-carousel-dots">
          {slides.map((_, slideIndex) => (
            <button
              type="button"
              key={slideIndex}
              className={`media-carousel-dot ${slideIndex === currentIndex ? "active" : ""}`}
              onClick={() => {
                setHeld(true);
                setDirection(slideIndex > currentIndex ? 1 : -1);
                setIndex(slideIndex);
              }}
              aria-label={format(messages.goToSlide, { n: slideIndex + 1 })}
              aria-current={slideIndex === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
