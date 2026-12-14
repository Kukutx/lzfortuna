"use client";

// The pond home, as in the original: an ASCII koi pond fills the screen; click anywhere on the water (or focus it
// and press Enter) to drop food. The corner counter shows the koi and the pellets in the water, flashing bright on
// every change. The koi steer around the intro and swim faintly under the lines of text. The ink drop is not part
// of the template: it is the launcher plugin, the same on every page.

import { Fragment, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { KoiPond, type KoiPondStats } from "./kit/koi-pond";
import type { Part, PondData } from "./data";
import { Nav } from "./nav";
import { usePondTheme } from "./theme-toggle";
import s from "./pond.module.css";

const FISH = 10;
const STILL_KEY = "pond-still";

/** The pause (WCAG 2.2.2): pressed, the koi hold still until food is dropped, as with reduced motion, which
 *  already holds them still and hides the switch. The choice is kept for the next visit and shared by open tabs. */
const stillListeners = new Set<() => void>();
// where storage is refused, the pause lasts for this page only
let stillInMemory = false;
function subscribeStill(change: () => void) {
  stillListeners.add(change);
  window.addEventListener("storage", change);
  return () => {
    stillListeners.delete(change);
    window.removeEventListener("storage", change);
  };
}
function readStill() {
  try {
    return localStorage.getItem(STILL_KEY) === "1";
  } catch {
    return stillInMemory;
  }
}
function toggleStill() {
  try {
    if (readStill()) localStorage.removeItem(STILL_KEY);
    else localStorage.setItem(STILL_KEY, "1");
  } catch {
    stillInMemory = !stillInMemory;
  }
  stillListeners.forEach((change) => change());
}

function Linked({ part }: { part: Part }) {
  if (typeof part === "string") return <>{part}</>;
  return part.href ? (
    <a className={s.link} href={part.href} {...(/^https?:/.test(part.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {part.text}
    </a>
  ) : (
    <span className={s.link}>{part.text}</span>
  );
}

export function PondHome({ data }: { data: PondData }) {
  const theme = usePondTheme();
  const still = useSyncExternalStore(subscribeStill, readStill, () => false);
  const [stats, setStats] = useState<KoiPondStats>({ fish: FISH, food: 0 });
  const [flash, setFlash] = useState(false);
  const raf = useRef(0);
  const introRef = useRef<HTMLElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  // the koi turn away from the bio and the links but swim right up to (and past) the motto;
  // under every line of text the pond is drawn only faintly, so it still shows between the lines
  const [avoid] = useState(() => [bioRef, socialRef]);
  const [dim] = useState(() => [navRef, statsRef, introRef]);

  // the pellet count jumps to full brightness on every change, then fades back over 0.6 s
  const lastFood = useRef(0);
  const onStats = useCallback((st: KoiPondStats) => {
    setStats(st);
    if (st.food !== lastFood.current) {
      lastFood.current = st.food;
      setFlash(true);
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        raf.current = requestAnimationFrame(() => setFlash(false));
      });
    }
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // The intro sits at the foot of a one-screen page. When the site's floating controls (music, the launcher)
  // stand in the intro's column, as on phones, the intro rises just clear of them (--pond-clear on the page).
  const pageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = pageRef.current, intro = introRef.current;
    if (!page || !intro) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const right = intro.getBoundingClientRect().right;
      const bottom = page.getBoundingClientRect().bottom;
      let clear = 0;
      for (const el of document.querySelectorAll<HTMLElement>("body > [data-plugin]")) {
        const r = el.getBoundingClientRect();
        if (r.width && r.height && r.left < right && r.top < bottom) clear = Math.max(clear, bottom - r.top);
      }
      page.style.setProperty("--pond-clear", `${Math.round(clear)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const sizes = new ResizeObserver(schedule);
    const watch = () => {
      sizes.disconnect();
      sizes.observe(page);
      document.querySelectorAll<HTMLElement>("body > [data-plugin]").forEach((el) => sizes.observe(el));
      schedule();
    };
    // plugins mount into <body> after hydration and can come and go
    const mounts = new MutationObserver(watch);
    mounts.observe(document.body, { childList: true });
    window.addEventListener("resize", schedule);
    watch();
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      mounts.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className={s.page} ref={pageRef}>
      <header className={s.header}>
        <Nav
          items={data.nav}
          current="home"
          labels={data.labels}
          navRef={navRef}
          extra={
            <button
              type="button"
              className={`${s.navItem} ${s.toggle} ${s.still} ${still ? s.active : ""}`}
              aria-pressed={still}
              aria-label={data.labels.stillName}
              onClick={toggleStill}
            >
              {data.labels.still}
            </button>
          }
        />
        {/* the counter changes with every pellet eaten: read on request, never announced */}
        <div className={s.stats} ref={statsRef}>
          <span aria-hidden="true">{stats.fish}</span>
          <span aria-hidden="true" className={flash ? s.flash : undefined}>
            {stats.food}
          </span>
          <span className={s.srOnly}>
            {data.labels.stats.replace("{fish}", String(stats.fish)).replace("{food}", String(stats.food))}
          </span>
        </div>
      </header>

      <main id="main" className={s.main}>
        <section className={s.intro} ref={introRef}>
          {data.motto.length > 0 && (
            <p className={s.motto}>
              {data.motto.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
              <span className={s.caret} aria-hidden="true" />
            </p>
          )}
          <div className={`${s.bio} ${data.motto.length ? "" : s.first}`} ref={bioRef}>
            <h1 className={s.greeting}>{data.greeting}</h1>
            {data.lines.map((line, i) => (
              <p key={i}>
                {line.map((part, j) => (
                  <Linked key={j} part={part} />
                ))}
              </p>
            ))}
          </div>
          {data.social.length > 0 && (
            <p className={s.social} ref={socialRef}>
              {data.social.map((l, i) => (
                <Fragment key={l.href}>
                  {i > 0 && <span className={s.sep}> / </span>}
                  <a
                    className={s.link}
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {l.text}
                  </a>
                </Fragment>
              ))}
            </p>
          )}
        </section>
      </main>

      {/* after the text in the DOM so Tab reaches the nav and links first; it lies underneath them */}
      <KoiPond
        className={s.pond}
        theme={theme}
        still={still}
        fishCount={FISH}
        label={data.labels.pond}
        onStats={onStats}
        avoid={avoid}
        dim={dim}
      />
    </div>
  );
}
