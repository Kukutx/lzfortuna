"use client";

import { useRefractData } from "../data-context";

import { sceneLayout } from "@/templates/_refract/lib/scene-progress";

import { useEffect, useRef, type CSSProperties } from "react";
import { animate, splitText, stagger, utils } from "animejs";

/** Reference sr(): each piece starts 25ms after the last, the gaps eased
 * outIn(2) across the run, so the middle of a word arrives closest together. */
function staggered(count: number) {
  const span = 25 * Math.max(0, count - 1);
  return (index: number) => {
    if (count < 2) return 0;
    const t = index / (count - 1);
    const eased =
      t < 0.5 ? (1 - (1 - 2 * t) ** 2) / 2 : ((2 * t - 1) ** 2 + 1) / 2;
    return Math.round(span * eased);
  };
}
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** Letters as a reader sees them: an accent stays on its letter. */
const graphemes = (text: string) =>
  typeof Intl.Segmenter === "function"
    ? Array.from(
        new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(
          text,
        ),
        (part) => part.segment,
      )
    : Array.from(text);

/** Words between spaces. Chinese and Japanese put none between words, so
 * each of their characters is a piece of its own and the line still wraps. */
const words = (text: string) =>
  text
    .split(/(\s+)/)
    .flatMap((piece) =>
      /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(piece)
        ? graphemes(piece)
        : [piece],
    )
    .filter(Boolean);

/** The name, one span per letter. The opening (intro.css) moves the letters;
 * they are in the server's HTML so the heading paints with the page, and the
 * same split shows with reduced motion or without JavaScript, so no path
 * changes the letter spacing of another. */
function SplitName({ name }: { name: string }) {
  const parts = name.split(" ").map(graphemes);
  const time = staggered(parts.flat().length);
  let index = 0;
  return (
    <>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {parts.map((part, partIndex) => (
          <span key={partIndex}>
            {partIndex > 0 && <br />}
            {partIndex > 0 && " "}
            <span className="intro-word">
              {part.map((char, charIndex) => (
                <span
                  className="intro-char"
                  key={charIndex}
                  style={delay(time(index++))}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

/** The tagline, one span per word, its spaces left between them. */
function SplitWords({ text }: { text: string }) {
  const pieces = words(text);
  const time = staggered(pieces.filter((piece) => piece.trim()).length);
  let index = 0;
  return pieces.map((piece, pieceIndex) =>
    piece.trim() ? (
      <span
        className="intro-word"
        key={pieceIndex}
        style={delay(time(index++))}
      >
        {piece}
      </span>
    ) : (
      piece
    ),
  );
}

export function HeroText({
  paused,
  reduced,
  opening,
}: {
  paused: boolean;
  reduced: boolean;
  /** The CSS opening is still playing; topics wait until it has finished. */
  opening: boolean;
}) {
  const { copy, profile, siteConfig } = useRefractData();
  const root = useRef<HTMLDivElement>(null);
  const topics = siteConfig.hero.rotatingTopics;
  const canRotate = topics.length > 1 && profile.tagline.endsWith(topics[0]);
  const prefix = canRotate
    ? profile.tagline.slice(0, -topics[0].length)
    : profile.tagline;

  useEffect(() => {
    if (
      !canRotate ||
      !root.current ||
      paused ||
      reduced ||
      opening ||
      matchMedia(sceneLayout.reducedQuery).matches
    )
      return;
    const elements = Array.from(
      root.current.querySelectorAll<HTMLElement>(".rotating-topic"),
    );
    const splits = elements.map((element) =>
      splitText(element, { words: true, chars: true, accessible: false }),
    );
    let current = 0,
      inView = false,
      disposed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let motion: ReturnType<typeof animate> | undefined;
    const schedule = () => {
      clearTimeout(timer);
      if (!disposed && inView && !document.hidden)
        timer = setTimeout(cycle, 2800);
    };
    const cycle = () => {
      const next = (current + 1) % elements.length;
      motion = animate(splits[current].chars, {
        opacity: 0,
        scaleX: 0,
        duration: 100,
        delay: stagger(25, { from: "last", ease: "in(3)" }),
        onComplete: () => {
          if (disposed) return;
          elements[current].style.visibility = "hidden";
          elements[next].style.visibility = "visible";
          utils.set(splits[next].chars, { opacity: 0, scaleX: 0, x: 10 });
          current = next;
          motion = animate(splits[current].chars, {
            opacity: 1,
            scaleX: 1,
            x: 0,
            duration: 150,
            delay: stagger(25, { ease: "in(3)", start: 100 }),
            ease: "out(3)",
            onComplete: schedule,
          });
        },
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer.observe(root.current);
    const visibility = () => {
      if (document.hidden) {
        clearTimeout(timer);
        motion?.pause();
      } else {
        motion?.resume();
        schedule();
      }
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      disposed = true;
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      motion?.revert();
      splits.forEach((split) => split.revert());
      elements.forEach((element, i) => {
        element.style.visibility = i ? "hidden" : "visible";
      });
    };
  }, [paused, reduced, canRotate, opening, topics]);

  return (
    <div className="intro-text" ref={root}>
      <h1>
        <SplitName name={profile.name} />
      </h1>
      <p className="intro-tagline">
        <span className="intro-prefix">
          <SplitWords text={prefix} />
        </span>
        {canRotate && (
          <span className="rotating-topics">
            <span className="sr-only">{topics[0]}</span>
            {topics.map((topic, i) => (
              <span
                className="rotating-topic"
                aria-hidden="true"
                key={topic}
                style={{ visibility: i ? "hidden" : "visible" }}
              >
                {topic}
              </span>
            ))}
          </span>
        )}
      </p>
      {!profile.positionRepeatsTagline && (
        <p className="intro-position">
          {[profile.role, profile.affiliationShort ?? profile.affiliation]
            .filter(Boolean)
            .join(", ")}
        </p>
      )}
      <span className="sr-only">
        {copy.basedIn} {profile.location}
      </span>
    </div>
  );
}
