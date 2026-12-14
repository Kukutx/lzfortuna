"use client";

// Small client islands of the page: the in-page navigation, the artwork (mounted when it comes near
// the viewport), the shuffle stack, the signature and the footer clock. The shuffle stack and
// the artwork are loaded only when they are about to be seen: their code is most of the page's script.

import {
  lazy,
  startTransition,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import type { ImageCard } from "./kit/card-stack";
import { STAGE as POCKET_STAGE } from "./kit/pocket/stage";
import { STAGE as STAMPS_STAGE } from "./kit/stamps/stage";
import s from "./stack.module.css";

/** Without JavaScript the artwork never mounts: its held space closes up. The signature is shown
 *  written, and the copy button, which cannot copy, steps aside for the e-mail link above it. */
export function NoScriptHolds() {
  return (
    <noscript>
      <style>{`.${s.hold},.${s.page} .${s.scripted}{display:none}.${s.sig} path{stroke-dashoffset:0}`}</style>
    </noscript>
  );
}

/** In-page navigation scrolls smoothly (instantly when reduced motion is preferred). */
export function NavLinks({ nav }: { nav: { label: string; target: string }[] }) {
  const go = (e: ReactMouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };
  return (
    <span className={s.navLinks}>
      {nav.map((n) => (
        <a key={n.target} href={`#${n.target}`} onClick={(e) => go(e, n.target)}>
          {n.label}
        </a>
      ))}
    </span>
  );
}

/** True once the element has come within `rootMargin` of the viewport. */
function useInView<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // the render it sets off is cut into short slices instead of one long task
          startTransition(() => setOn(true));
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, on] as const;
}

/** The author's signature, written stroke by stroke in one second once it comes into view, as in the
 *  original: each stroke takes its share of the second by its length, at one steady pen speed. */
export function Signature({ viewBox, strokes, label }: {
  viewBox: string;
  strokes: { d: string; width?: number }[];
  label: string;
}) {
  const [ref, on] = useInView<HTMLDivElement>("0px 0px -10px 0px");
  const [timing, setTiming] = useState<{ d: number; at: number }[] | null>(null);
  useEffect(() => {
    const paths = [...(ref.current?.querySelectorAll("path") ?? [])];
    const lengths = paths.map((p) => p.getTotalLength());
    const total = lengths.reduce((a, b) => a + b, 0) || 1;
    let at = 0;
    setTiming(lengths.map((length) => {
      const d = length / total;
      const t = { d, at };
      at += d;
      return t;
    }));
  }, [ref, strokes]);
  return (
    <div ref={ref} className={s.sig} data-on={on && timing !== null}>
      <svg viewBox={viewBox} role="img" aria-label={label}>
        {strokes.map((st, i) => (
          <path
            key={i}
            d={st.d}
            strokeWidth={st.width ?? 2}
            pathLength={1}
            style={timing?.[i] ? ({ "--d": `${timing[i].d}s`, "--at": `${timing[i].at}s` } as CSSProperties) : undefined}
          />
        ))}
      </svg>
    </div>
  );
}

const CardStack = lazy(() => import("./kit/card-stack"));
const Pocket = lazy(() => import("./kit/pocket"));
const Stamps = lazy(() => import("./kit/stamps"));

/** Mounts its children once they come near the viewport (loading their code then); until they are
 *  ready it holds their space (w:h, max height). */
function Lazy({ ratio, max, className, children }: { ratio: number; max: number; className?: string; children: ReactNode }) {
  const [ref, on] = useInView<HTMLDivElement>("700px 0px");
  const hold = <div className={s.hold} style={{ aspectRatio: ratio, maxHeight: max }} aria-hidden />;
  return (
    <div ref={ref} className={className}>
      {on ? <Suspense fallback={hold}>{children}</Suspense> : hold}
    </div>
  );
}

/** The artwork: prints tucked in their pocket, and the stamps. */
export function Art({ pocketLabel }: { pocketLabel?: { title?: string; tool?: string; date?: string } }) {
  return (
    <>
      <Lazy className={s.pocketBox} ratio={POCKET_STAGE.w / POCKET_STAGE.h} max={POCKET_STAGE.h}>
        <Pocket label={pocketLabel ? { ...DEFAULT_POCKET, ...pocketLabel } : undefined} />
      </Lazy>
      <Lazy className={s.stampsBox} ratio={STAMPS_STAGE.w / STAMPS_STAGE.h} max={STAMPS_STAGE.h}>
        <Stamps />
      </Lazy>
    </>
  );
}
const DEFAULT_POCKET = { title: "digital art", tool: "tool: procreate", date: "sep 2024" };

/** The shuffle stack under the fan: the projects' pictures as frosted cards on their grey surface. */
export function Shuffle({ cards }: { cards: ImageCard[] }) {
  return (
    <Lazy className={s.payBox} ratio={620 / 262} max={262}>
      <CardStack cards={cards} className={s.payStack} />
    </Lazy>
  );
}

/** The footer clock shows the author's local time; it ticks only while it is on screen. */
export function WallClock({ timeZone, locale }: { timeZone: string; locale: string }) {
  const [t, setT] = useState("");
  const ref = useRef<HTMLTimeElement>(null);
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return;
    let format: Intl.DateTimeFormat;
    try {
      format = new Intl.DateTimeFormat(locale, {
        timeZone,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h12",
        timeZoneName: "shortOffset",
      });
    } catch {
      return;
    }
    let id = 0;
    const tick = () => {
      const parts = Object.fromEntries(format.formatToParts(new Date()).map((p) => [p.type, p.value]));
      const hour = String(parts.hour).replace(/^0(?=\d)/, "");
      setT(`${hour}:${parts.minute}:${parts.second} ${parts.timeZoneName ?? ""}`.trim());
      // tick on whole seconds, like a wall clock
      id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => clearTimeout(id);
  }, [timeZone, locale, seen]);
  return (
    <time ref={ref} suppressHydrationWarning>
      {t}
    </time>
  );
}
