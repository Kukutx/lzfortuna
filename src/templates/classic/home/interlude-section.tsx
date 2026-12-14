"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type CSSProperties } from "react";
import { useMotionActivity } from "@/hooks/use-motion-activity";
import { mediaDimensions } from "@/site/media";
import { WordReveal } from "@/components/motion-text";
import { sectionChildVariants, sectionRevealVariants } from "./motion-presets";
import { useMobileViewport } from "@/hooks/use-media-query";
import { useViewReveal } from "@/hooks/use-view-reveal";
import { useClassicContent } from "../content-provider";

const NIGHT_STAR_LAYOUT = (() => {
  // Seeded pseudo-random layout keeps an organic star field while
  // producing identical SSR and hydration output in Next.js.
  let seed = 123456789;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 50 }, (_, id) => ({
    id,
    x: random() * 100,
    y: random() * 100,
    size: random() * 2 + 1,
    delay: random() * 2,
    duration: random() * 1.5 + 0.5,
  }));
})();

const underlineVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 0.4,
    transition: { duration: 1.2, delay: 1.2 },
  },
};

export function InterludeSection() {
  const { interlude } = useClassicContent();
  const sectionRef = useRef<HTMLElement>(null);
  const { active, reducedMotion } = useMotionActivity(sectionRef);
  // The birds fly only while their section is on screen.
  const birdsRef = useRef<HTMLElement>(null);
  const { active: birdsActive } = useMotionActivity(birdsRef);
  const mountain = useRef<HTMLDivElement>(null);
  const nightCopy = useRef<HTMLDivElement>(null);
  const returnCopy = useRef<HTMLDivElement>(null);
  // The copy reveals as soon as it enters, as on the original site.
  const nightReveal = useViewReveal(nightCopy, { rootMargin: "0px" });
  const returnReveal = useViewReveal(returnCopy, { rootMargin: "0px" });
  const mobile = useMobileViewport();
  const { scrollYProgress } = useScroll({
    target: mountain,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const stars = NIGHT_STAR_LAYOUT;
  return (
    <>
      <section
        id="interlude"
        ref={sectionRef}
        className="night-section"
        data-motion-active={active}
      >
        <div className="star-field" aria-hidden="true">
          {stars.map((s) => (
            <div
              key={s.id}
              className="star"
              style={
                {
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                  "--star-duration": `${s.duration}s`,
                  "--star-delay": `${s.delay}s`,
                } as CSSProperties
              }
            />
          ))}
          <div className="falling-star-container">
            <div className="falling-star fs-1" />
            <div className="falling-star fs-2" />
            <div className="falling-star fs-3" />
          </div>
        </div>
        <div className="container night-content">
          <motion.div
            ref={nightCopy}
            variants={sectionRevealVariants}
            initial={false}
            animate={nightReveal}
          >
            <motion.div variants={sectionChildVariants}>
              <h2 className="night-text">
                <WordReveal color="#fff" style={{ overflow: "visible" }}>
                  {interlude.title}
                </WordReveal>
              </h2>
            </motion.div>
            <motion.p
              className="night-desc section-supporting-copy"
              variants={sectionChildVariants}
            >
              {interlude.description}
            </motion.p>
          </motion.div>
        </div>
      </section>
      <section
        ref={birdsRef}
        className="blank-section"
        data-motion-active={birdsActive}
        style={{
          paddingBottom: 0,
          marginBottom: 0,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {["one", "two", "three", "four"].map((n) => (
          <div key={n} className={`bird-container bird-container-${n}`}>
            <div className={`bird bird-${n}`} />
          </div>
        ))}
        <div className="container">
          <motion.div
            ref={returnCopy}
            variants={sectionRevealVariants}
            initial={false}
            animate={returnReveal}
            style={{
              textAlign: "center",
              paddingTop: "10vh",
              paddingBottom: 0,
              marginBottom: 0,
            }}
          >
            <motion.div variants={sectionChildVariants}>
              <h2 className="simple-text">
                <WordReveal>{interlude.returnTitle}</WordReveal>
                <br />
                <span style={{ position: "relative", display: "inline-block" }}>
                  <WordReveal delay={0.2} className="simple-text-handwritten">
                    {interlude.handwrittenTitle}
                  </WordReveal>
                  <svg
                    viewBox="0 0 300 20"
                    fill="none"
                    style={{
                      position: "absolute",
                      bottom: "-15px",
                      left: "-10%",
                      width: "120%",
                      height: ".6em",
                      zIndex: -1,
                      pointerEvents: "none",
                      overflow: "visible",
                    }}
                  >
                    <motion.path
                      d="M5 12C50 2 100 20 150 12C200 4 250 15 295 10"
                      stroke="var(--color-highlight)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      // Drawn by the copy's reveal; the server renders it
                      // drawn.
                      variants={underlineVariants}
                      style={{ opacity: 0.4 }}
                    />
                  </svg>
                </span>
              </h2>
            </motion.div>
            <motion.p
              variants={sectionChildVariants}
              className="section-supporting-copy"
              style={{ margin: "2rem auto 0", maxWidth: 800 }}
            >
              {interlude.returnDescription}
            </motion.p>
          </motion.div>
        </div>
        <motion.div
          ref={mountain}
          className="mountain-frame"
          style={{
            width: "100vw",
            marginLeft: "calc(-50vw + 50%)",
            marginTop: mobile ? "4rem" : 0,
            marginBottom: 0,
            lineHeight: 0,
            position: "relative",
            overflow: "hidden",
            opacity: 1,
          }}
        >
          <motion.div
            className="mountain-media"
            style={{
              position: "relative",
              display: "block",
              overflow: "hidden",
              y: mobile || reducedMotion ? 0 : y,
              willChange: mobile ? "auto" : "transform",
            }}
          >
            <img
              className="mountain-image"
              src={interlude.image}
              alt=""
              {...mediaDimensions(interlude.image)}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                imageRendering: "auto",
              }}
            />
            {!mobile && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "60%",
                  background:
                    "linear-gradient(to bottom,transparent 0%,transparent 40%,rgba(255,255,255,.15) 55%,rgba(255,255,255,.4) 70%,rgba(255,255,255,.7) 85%,#fff 100%)",
                  pointerEvents: "none",
                  mixBlendMode: "normal",
                  opacity: 1,
                  visibility: "visible",
                }}
              />
            )}
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
