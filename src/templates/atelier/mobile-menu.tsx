"use client";

import { useEffect, useState } from "react";
import styles from "./atelier.module.css";
import type { NavItem } from "./atelier";

/** The small-screen menu: a disclosure button and the site's links. */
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

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        aria-controls="atelier-mobile-menu"
        aria-expanded={open}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
      >
        <span
          aria-hidden="true"
          className={styles.menuIcon}
          data-open={open ? "" : undefined}
        />
      </button>
      {open && (
        <nav
          id="atelier-mobile-menu"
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
