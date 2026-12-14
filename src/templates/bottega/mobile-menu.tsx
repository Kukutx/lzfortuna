"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./bottega.module.css";
import type { NavItem } from "./shop";

// The only interactive part of the home page; everything else is static HTML.
export function MobileMenu({
  items,
  openLabel,
  closeLabel,
  navLabel,
}: {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const inside = (node: EventTarget | null) =>
      node instanceof Node &&
      Boolean(button.current?.contains(node) || menu.current?.contains(node));
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // The links go away with the menu: give focus back to the button
      // rather than letting it fall to the top of the page.
      if (inside(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
    // The open menu lies over the top of the page. Close it once focus or a
    // tap moves anywhere else, so it never covers the element in focus.
    const onElsewhere = (event: Event) => {
      if (!inside(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onEscape);
    document.addEventListener("focusin", onElsewhere);
    document.addEventListener("pointerdown", onElsewhere);
    return () => {
      window.removeEventListener("keydown", onEscape);
      document.removeEventListener("focusin", onElsewhere);
      document.removeEventListener("pointerdown", onElsewhere);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.menuButton}
        aria-controls="bottega-mobile-menu"
        aria-expanded={open}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "☰"}
      </button>
      {open && (
        <nav
          ref={menu}
          id="bottega-mobile-menu"
          className={styles.mobileMenu}
          aria-label={navLabel}
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={styles.mobileLink}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
