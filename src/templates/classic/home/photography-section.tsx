"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo, useCallback, useRef, useState } from "react";
import { CharReveal } from "@/components/motion-text";
import { GalleryLightbox, PhotoCard } from "@/components/media/gallery";
import { format } from "@/i18n/format";
import { useMobileViewport } from "@/hooks/use-media-query";
import { useViewReveal } from "@/hooks/use-view-reveal";
import { sectionChildVariants, sectionRevealVariants } from "./motion-presets";
import { useClassicContent } from "../content-provider";

// Keep the entire motion-provider subtree outside modal state updates.
// Memoizing cards alone does not isolate them from changed motion context.
const PhotographyContent = memo(function PhotographyContent({
  onSelect,
}: {
  onSelect: (index: number) => void;
}) {
  const { photographyIntro, photographs, messages } = useClassicContent();
  const mobile = useMobileViewport();
  const inner = useRef<HTMLDivElement>(null);
  const reveal = useViewReveal(inner);
  return (
    <section id="photography" style={{ padding: "6rem 0" }}>
      <motion.div
        ref={inner}
        variants={sectionRevealVariants}
        initial={false}
        animate={reveal}
        className="section-inner"
      >
        <motion.div variants={sectionChildVariants}>
          <h2 className="section-label">
            <CharReveal>{messages.photography}</CharReveal>
          </h2>
        </motion.div>
        <motion.p
          variants={sectionChildVariants}
          style={{ fontSize: "1.1rem", marginBottom: "2rem" }}
        >
          {photographyIntro}
        </motion.p>
        <motion.div variants={sectionChildVariants} className="captures-grid">
          {photographs.map((image, i) => (
            <PhotoCard
              key={`${image.src}-${i}`}
              image={image}
              disableHover={mobile}
              disableParallax={mobile}
              revealOnScroll
              ariaLabel={format(messages.openPhotograph, {
                n: i + 1,
                total: photographs.length,
              })}
              onClick={() => onSelect(i)}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
});

export function Photography() {
  const { photographs, media } = useClassicContent();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeGallery = useCallback(() => setSelectedIndex(null), []);
  return (
    <div className="container">
      <PhotographyContent onSelect={setSelectedIndex} />
      <AnimatePresence>
        {selectedIndex !== null && (
          <GalleryLightbox
            images={photographs}
            messages={media}
            initialIndex={selectedIndex}
            onClose={closeGallery}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
