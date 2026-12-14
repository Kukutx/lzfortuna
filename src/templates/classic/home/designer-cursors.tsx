"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useClassicContent } from "../content-provider";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const DESIGNER = "#00D1FF";
const DESIGNER_INK = "#00262F";
const VISITOR = "#D92D3C";
// Label text on each cursor colour, at 4.5:1 or more: dark ink on the light
// cyan, white on the red.
const ink = (color: string) => (color === DESIGNER ? DESIGNER_INK : "#fff");

function Pointer({
  x,
  y,
  color,
  name,
  isAnimated = false,
  showName = true,
}: {
  x: number;
  y: number;
  color: string;
  name: string;
  isAnimated?: boolean;
  showName?: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 15000,
        transition: isAnimated
          ? "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)"
          : "none",
        willChange: "transform, left, top",
      }}
    >
      <svg
        width="18"
        height="24"
        viewBox="0 0 18 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
      >
        <path
          d="M0 0L6.77143 22.2286L9.68571 12.5143L18 9.68571L0 0Z"
          fill={color}
        />
      </svg>
      {showName && (
        <div
          style={{
            background: color,
            padding: "4px 8px",
            borderRadius: "0 4px 4px 4px",
            marginTop: 4,
            marginLeft: 4,
            color: ink(color),
            fontSize: 12,
            fontWeight: 600,
            whiteSpace: "nowrap",
            boxShadow: "0 2px 4px rgba(0,0,0,.2)",
          }}
        >
          {name}
        </div>
      )}
    </div>
  );
}
export function DesignerCursors() {
  const { identity, messages } = useClassicContent();
  type SelectionRect = {
    top: number;
    left: number;
    width: number;
    height: number;
  };
  type DesignerState = {
    x: number;
    y: number;
    targetRect: SelectionRect | null;
    elementLabel: string;
  };

  const [user, setUser] = useState({ x: -100, y: -100 });
  const [designer, setDesigner] = useState<DesignerState>({
    x: 100,
    y: 260,
    targetRect: null,
    elementLabel: "",
  });
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const positionFrame = window.requestAnimationFrame(() => {
      setDesigner((current) => ({
        ...current,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      }));
    });
    const mouse = (event: MouseEvent) =>
      setUser({ x: event.clientX, y: event.clientY });
    const updateVisibility = () => {
      const hero = document.querySelector(".hero-grid");
      if (!hero) {
        setVisible(false);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom > 0 && rect.top < window.innerHeight);
    };
    window.addEventListener("mousemove", mouse);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    updateVisibility();
    return () => {
      window.cancelAnimationFrame(positionFrame);
      window.removeEventListener("mousemove", mouse);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const timers: number[] = [];
    const decorativeAnimations = new Set<Animation>();
    const later = (fn: () => void, delay: number) => {
      const timer = window.setTimeout(fn, delay);
      timers.push(timer);
      return timer;
    };

    const run = () => {
      let target: HTMLElement | null = null;
      let label = messages.cursorText;
      if (phase === 0) {
        target = document.querySelector<HTMLElement>(".hero-bio p");
      } else if (phase === 1) {
        target = document.querySelector<HTMLElement>(".profile-portrait-card");
        label = messages.cursorImage;
        if (!target) {
          setPhase(2);
          return;
        }
      } else {
        const selectors = [".hero-title", ".hero-bio p"];
        target = document.querySelector<HTMLElement>(
          selectors[Math.floor(Math.random() * selectors.length)],
        );
      }
      if (!target) {
        later(run, 1000);
        return;
      }

      const rect = target.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const left = rect.left + window.scrollX;
      const right = rect.right + window.scrollX;
      const bottom = rect.bottom + window.scrollY;
      setDesigner((current) => ({
        ...current,
        x: left + 10,
        y: top + rect.height / 2,
        targetRect: null,
        elementLabel: label,
      }));

      later(() => {
        setDesigner((current) => ({
          ...current,
          x: right - 10,
          y: bottom - rect.height / 2,
          targetRect: { top, left, width: rect.width, height: rect.height },
          elementLabel: label,
        }));

        const dx = (Math.random() - 0.5) * 4;
        const dy = (Math.random() - 0.5) * 4;
        const animation = target.animate(
          [
            { transform: "translate(0px, 0px)" },
            { transform: `translate(${dx}px, ${dy}px)` },
          ],
          {
            duration: 300,
            easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
            fill: "forwards",
          },
        );
        decorativeAnimations.add(animation);
        later(() => {
          animation.cancel();
          decorativeAnimations.delete(animation);
        }, 600);

        if (phase === 0) {
          later(() => {
            setDesigner((current) => ({ ...current, targetRect: null }));
            setPhase(1);
          }, 2000);
        } else if (phase === 1) {
          later(() => {
            setDesigner((current) => ({ ...current, targetRect: null }));
            setPhase(2);
          }, 2500);
        } else {
          later(() => {
            setDesigner((current) => ({ ...current, targetRect: null }));
            later(() => setPhase(0), 2000);
          }, 2000);
        }
      }, 800);
    };

    later(run, 1000);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      decorativeAnimations.forEach((animation) => animation.cancel());
      decorativeAnimations.clear();
    };
  }, [phase, reducedMotion, visible, messages]);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const old = document.body.style.cursor;
    document.body.style.cursor = "none";
    const style = document.createElement("style");
    style.id = "next-hide-cursor";
    style.textContent =
      'body,a,button,input,[role="button"]{cursor:none!important}';
    document.head.appendChild(style);
    return () => {
      document.body.style.cursor = old;
      style.remove();
    };
  }, [reducedMotion, visible]);

  if (!visible || reducedMotion) return null;
  return (
    <>
      <div
        aria-hidden="true"
        data-designer-overlay
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 15000,
        }}
      >
        <AnimatePresence>
          {designer.targetRect && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "absolute",
                top: designer.targetRect.top,
                left: designer.targetRect.left,
                width: designer.targetRect.width,
                height: designer.targetRect.height,
                border: `2px solid ${DESIGNER}`,
                backgroundColor: "rgba(0, 209, 255, 0.15)",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -24,
                  left: -2,
                  background: DESIGNER,
                  color: DESIGNER_INK,
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "3px 6px",
                  borderRadius: "2px 2px 2px 0",
                }}
              >
                {designer.elementLabel || messages.cursorElement}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <Pointer
          x={designer.x}
          y={designer.y}
          color={DESIGNER}
          name={identity.name}
          isAnimated
        />
      </div>
      <div
        aria-hidden="true"
        data-user-pointer
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 30000,
        }}
      >
        <Pointer
          x={user.x}
          y={user.y}
          color={VISITOR}
          name={messages.cursorYou}
        />
      </div>
    </>
  );
}
