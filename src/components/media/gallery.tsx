"use client";

import "./gallery.css";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal, flushSync } from "react-dom";
import type { SiteMediaAsset } from "@/site/schema";
import { mediaDimensions } from "@/site/media";
import { useViewportActivity } from "@/hooks/use-viewport-activity";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { useModalDialog } from "@/hooks/use-modal-dialog";
import type { MediaMessages } from "./messages";
import photoStyles from "./photo-card.module.css";

const MotionImage = motion.create(Image);

function ParallaxMotion({
  target,
  children,
}: {
  target: RefObject<HTMLDivElement | null>;
  children: (y: MotionValue<string>) => ReactNode;
}) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  // The image is 120% tall: translating it by 10% of its own height would
  // exceed the frame's 10% overscan. Keep a small covered edge at both ends.
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return children(y);
}

function ParallaxPhoto({
  target,
  children,
}: {
  target: RefObject<HTMLDivElement | null>;
  children: (y: MotionValue<string> | number, active: boolean) => ReactNode;
}) {
  // Only mount viewport/parallax observers when the caller actually enables
  // the effect. Mobile and reduced-motion cards stay as lightweight images.
  const active = useViewportActivity(target);
  return active ? (
    <ParallaxMotion target={target}>
      {(y) => children(y, active)}
    </ParallaxMotion>
  ) : (
    children(0, false)
  );
}

export function PhotoCard({
  image,
  isPolaroid = false,
  onClick,
  disableHover = false,
  disableParallax = false,
  revealOnScroll = false,
  ariaLabel,
}: {
  image: SiteMediaAsset;
  isPolaroid?: boolean;
  /** Makes the card a button; give it an `ariaLabel` then. */
  onClick?: () => void;
  disableHover?: boolean;
  disableParallax?: boolean;
  revealOnScroll?: boolean;
  ariaLabel?: string;
}) {
  const { src, alt } = image;
  const reducedMotion = usePrefersReducedMotion();
  const hoverEnabled = !disableHover && !reducedMotion;
  const ref = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  // Fade the photo in once decoded instead of flashing the frame colour.
  const [loaded, setLoaded] = useState(false);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!revealOnScroll || reducedMotion || !element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.05 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [revealOnScroll, reducedMotion]);
  useEffect(() => {
    if (hoverEnabled || !tiltRef.current) return;
    tiltRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  }, [hoverEnabled]);
  const interactive = Boolean(onClick);
  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!interactive || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    onClick?.();
  };

  const renderImage = (
    parallaxY: MotionValue<string> | number,
    active: boolean,
  ) => (
    <MotionImage
      src={src}
      alt={alt}
      loading="lazy"
      {...mediaDimensions(src)}
      sizes={
        isPolaroid
          ? "(max-width: 767px) 70vw, 25vw"
          : "(max-width: 767px) 100vw, 33vw"
      }
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      initial={false}
      animate={{
        opacity: revealOnScroll || loaded ? 1 : 0,
        scale: hoverEnabled && hover ? 1.1 : 1,
      }}
      transition={{
        opacity: { duration: reducedMotion ? 0 : 0.3 },
        scale: { duration: reducedMotion ? 0 : 0.4, ease: "easeOut" },
      }}
      style={{
        width: "100%",
        height: isPolaroid ? "100%" : "120%",
        objectFit: "cover",
        pointerEvents: "none",
        y: isPolaroid ? 0 : parallaxY,
        position: "absolute",
        top: isPolaroid ? 0 : "-10%",
        left: 0,
        borderRadius: 0,
        willChange: isPolaroid || active ? "transform" : "auto",
        transform: isPolaroid ? "translateZ(0)" : undefined,
        backfaceVisibility:
          isPolaroid || parallaxY !== 0 ? "hidden" : "visible",
        WebkitBackfaceVisibility:
          isPolaroid || parallaxY !== 0 ? "hidden" : "visible",
      }}
    />
  );

  return (
    <div
      ref={ref}
      className={photoStyles.card}
      data-photo-reveal={
        revealOnScroll
          ? loaded && (entered || reducedMotion)
            ? "visible"
            : "pending"
          : undefined
      }
      style={{ perspective: 1000, aspectRatio: isPolaroid ? "1/1.2" : "9/16" }}
      onClick={onClick}
      onFocus={revealOnScroll ? () => setEntered(true) : undefined}
      onKeyDown={interactive ? handleKeyDown : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? ariaLabel : undefined}
    >
      <div
        ref={tiltRef}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: isPolaroid ? 2 : 24,
          overflow: "hidden",
          cursor: interactive ? "pointer" : "default",
          boxShadow:
            hoverEnabled && hover
              ? "0 20px 40px rgba(0,0,0,.2)"
              : "0 4px 15px rgba(0,0,0,.1)",
          position: "relative",
          zIndex: hoverEnabled && hover ? 10 : undefined,
          background: isPolaroid ? "rgba(255,255,255,.9)" : "transparent",
          backdropFilter: isPolaroid ? "blur(4px)" : "none",
          WebkitBackdropFilter: isPolaroid ? "blur(4px)" : "none",
          padding: isPolaroid ? "12px 12px 40px 12px" : 0,
          border: isPolaroid ? "1px solid rgba(255,255,255,0.5)" : "none",
          transition:
            isPolaroid && hoverEnabled
              ? "transform 180ms ease-out, box-shadow 250ms ease"
              : "box-shadow 250ms ease",
          transform: "rotateX(0deg) rotateY(0deg)",
        }}
        onMouseMove={
          isPolaroid && hoverEnabled
            ? (event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x =
                  (event.clientX - rect.left - rect.width / 2) / rect.width;
                const y =
                  (event.clientY - rect.top - rect.height / 2) / rect.height;
                event.currentTarget.style.transform = `rotateX(${-y * 20}deg) rotateY(${x * 20}deg)`;
              }
            : undefined
        }
        onMouseEnter={() => setHover(hoverEnabled)}
        onMouseLeave={(event) => {
          setHover(false);
          event.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)";
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: isPolaroid
              ? "var(--ui-bg-secondary)"
              : "transparent",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {!isPolaroid ? (
            !disableParallax && !reducedMotion ? (
              <ParallaxPhoto target={ref}>{renderImage}</ParallaxPhoto>
            ) : (
              renderImage(0, false)
            )
          ) : (
            renderImage(0, true)
          )}
        </div>
      </div>
    </div>
  );
}

type GalleryLightboxProps = {
  images: readonly SiteMediaAsset[];
  initialIndex: number;
  onClose: () => void;
  messages: MediaMessages;
};

function galleryIndex(index: number, length: number) {
  return Number.isFinite(index)
    ? Math.max(0, Math.min(Math.trunc(index), length - 1))
    : 0;
}

export function GalleryLightbox(props: GalleryLightboxProps) {
  // Empty data must release the modal, scroll lock and keyboard listeners.
  return props.images.length ? <GalleryContent {...props} /> : null;
}

function GalleryContent({
  images,
  initialIndex,
  onClose,
  messages,
}: GalleryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { dialogRef, keyboardClosing, dialogProps } = useModalDialog({
    onClose,
    initialFocus: closeButtonRef,
    gutterColor: "#000",
    onKey: (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      // The listener sits on window, outside React's discrete-event
      // priority. Commit the keyboard swap synchronously so the next paint
      // is not delayed by the default scheduler queue.
      flushSync(() => move(event.key === "ArrowLeft" ? -1 : 1, false));
    },
  });
  const reducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setIndex] = useState(() =>
      galleryIndex(initialIndex, images.length),
    ),
    [direction, setDirection] = useState(0),
    [warmImageIndices, setWarmImageIndices] = useState(() => [
      galleryIndex(initialIndex, images.length),
    ]);
  const index = galleryIndex(selectedIndex, images.length);
  const dimensions = mediaDimensions(images[index].src);
  const lightboxSizes =
    dimensions.width <= dimensions.height
      ? "(max-width: 767px) 85vw, 35vw"
      : "(max-width: 767px) 85vw, 70vw";
  const imageStyle = (imageIndex: number): CSSProperties => {
    const size = mediaDimensions(images[imageIndex].src);
    return {
      // Layout follows the authored source ratio and viewport, never the
      // optimizer's selected raster width (for example a 384px srcset entry).
      width: `min(${size.width}px, 100%, ${(85 * size.width) / size.height}dvh)`,
      height: "auto",
      aspectRatio: `${size.width} / ${size.height}`,
      maxWidth: "100%",
      maxHeight: "100%",
      objectFit: "contain",
      position: "absolute",
      borderRadius: 4,
      boxShadow: "0 20px 50px rgba(0,0,0,.5)",
    };
  };
  const lightboxImageStyle = imageStyle(index);
  const staticImageIndices = [...warmImageIndices, index].filter(
    (value, position, values) =>
      value < images.length && values.indexOf(value) === position,
  );
  const move = useCallback(
    (d: number, animate = true) => {
      setDirection(animate ? d : 0);
      setIndex(
        (current) =>
          (galleryIndex(current, images.length) + d + images.length) %
          images.length,
      );
    },
    [images.length],
  );
  useEffect(() => {
    if (images.length < 2) return;
    const timer = window.setTimeout(() => {
      const desired = [
        (index - 1 + images.length) % images.length,
        index,
        (index + 1) % images.length,
      ].filter((value, position, values) => values.indexOf(value) === position);
      setWarmImageIndices(desired);
    }, 100);
    return () => window.clearTimeout(timer);
  }, [images.length, index]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (images.length < 2) {
      dialog.dataset.neighborPreloadReady = "true";
      return;
    }
    dialog.dataset.neighborPreloadReady = "false";
    const adjacent = [
      (index - 1 + images.length) % images.length,
      (index + 1) % images.length,
    ];
    if (!adjacent.every((imageIndex) => warmImageIndices.includes(imageIndex)))
      return;
    let cancelled = false;
    const frame = window.requestAnimationFrame(() => {
      const neighbors = [
        ...dialog.querySelectorAll<HTMLImageElement>(
          'img[data-gallery-neighbor="true"]',
        ),
      ];
      void Promise.allSettled(
        neighbors.map((image) => image.decode().catch(() => {})),
      ).then(() => {
        if (!cancelled && dialogRef.current)
          dialogRef.current.dataset.neighborPreloadReady = "true";
      });
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [dialogRef, images.length, index, warmImageIndices]);
  return createPortal(
    <motion.dialog
      {...dialogProps}
      initial={{ opacity: reducedMotion ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: keyboardClosing ? 1 : 0 }}
      transition={{ duration: reducedMotion || keyboardClosing ? 0 : 0.3 }}
      className="gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={messages.photographyViewer}
      style={{
        position: "fixed",
        inset: 0,
        width: "calc(100vw + var(--modal-scrollbar-width, 0px))",
        height: "100dvh",
        maxWidth: "none",
        maxHeight: "none",
        margin: 0,
        padding: 0,
        border: 0,
        background: "transparent",
        zIndex: 20001,
        alignItems: "center",
        justifyContent: "center",
        contain: "layout paint",
      }}
    >
      <button
        type="button"
        ref={closeButtonRef}
        onClick={onClose}
        aria-label={messages.closeGallery}
        style={{
          position: "absolute",
          top: "2rem",
          right: "2rem",
          background: "rgba(255,255,255,.1)",
          border: 0,
          borderRadius: "50%",
          width: 48,
          height: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          zIndex: 10,
          cursor: "pointer",
        }}
      >
        <X size={24} />
      </button>
      <div
        aria-live="polite"
        aria-atomic="true"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,.6)",
          fontFamily: "var(--font-main)",
          fontSize: ".9rem",
        }}
      >
        {index + 1} / {images.length}
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          move(-1);
        }}
        className="gallery-nav-btn prev"
        aria-label={messages.previousImage}
        style={{
          position: "absolute",
          left: "2rem",
          background: "rgba(255,255,255,.1)",
          border: 0,
          borderRadius: "50%",
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          zIndex: 10,
          cursor: "pointer",
          transition: "background 0.2s",
        }}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          move(1);
        }}
        className="gallery-nav-btn next"
        aria-label={messages.nextImage}
        style={{
          position: "absolute",
          right: "2rem",
          background: "rgba(255,255,255,.1)",
          border: 0,
          borderRadius: "50%",
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          zIndex: 10,
          cursor: "pointer",
          transition: "background 0.2s",
        }}
      >
        <ChevronRight size={28} />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "85vw",
          height: "85dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {reducedMotion || direction === 0 ? (
          <>
            {staticImageIndices.map((imageIndex) => {
              const asset = images[imageIndex];
              const size = mediaDimensions(asset.src);
              const sizes =
                size.width <= size.height
                  ? "(max-width: 767px) 85vw, 35vw"
                  : "(max-width: 767px) 85vw, 70vw";
              const current = imageIndex === index;
              return (
                <Image
                  key={imageIndex}
                  src={asset.src}
                  alt={current ? asset.alt : ""}
                  aria-hidden={!current}
                  data-gallery-neighbor={current ? undefined : "true"}
                  {...size}
                  sizes={sizes}
                  loading="eager"
                  fetchPriority={current ? "high" : "auto"}
                  draggable={false}
                  style={{
                    ...imageStyle(imageIndex),
                    opacity: current ? 1 : 0,
                    pointerEvents: current ? "auto" : "none",
                    // Keep the warm lightbox trio on compositor-backed layers
                    // so the first keyboard swap does not pay a cold raster cost.
                    willChange: "opacity",
                    transform: "translateZ(0)",
                  }}
                />
              );
            })}
          </>
        ) : (
          <AnimatePresence initial={false} custom={direction}>
            <MotionImage
              key={index}
              src={images[index].src}
              alt={images[index].alt}
              {...dimensions}
              sizes={lightboxSizes}
              custom={direction}
              initial={{
                x: direction > 0 ? 96 : -96,
                opacity: 0,
                scale: 0.96,
              }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{
                x: direction < 0 ? 96 : -96,
                opacity: 0,
                scale: 0.96,
              }}
              transition={{
                x: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.14 },
                scale: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
              }}
              style={lightboxImageStyle}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(_, info) => {
                const score = Math.abs(info.offset.x) * info.velocity.x;
                if (score < -10000) move(1);
                else if (score > 10000) move(-1);
              }}
            />
          </AnimatePresence>
        )}
      </div>
    </motion.dialog>,
    document.body,
  );
}
