"use client";

import { useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useModalDialog } from "@/hooks/use-modal-dialog";
import styles from "./dialog.module.css";

/** The dialog the business plugins open in place (contact, booking, cookie
 * preferences): a native modal `<dialog>` in the top layer, so no template
 * stacking context can cover it, centred on wide screens and a bottom sheet
 * on phones. Mount it only while open. It reads the template's `--fw-*`
 * tokens and falls back to a neutral light look.
 *
 * `guard` keeps a backdrop click from closing it, for a form with unsent
 * input; Escape and the close button still close. */
export function PluginDialog({
  title,
  intro,
  closeLabel,
  onClose,
  guard = false,
  children,
  footer,
  plugin,
}: {
  title: string;
  intro?: ReactNode;
  closeLabel: string;
  onClose: () => void;
  guard?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  /** The owning plugin's id, for its own styles and tests. */
  plugin: string;
}) {
  const heading = useId();
  const closeButton = useRef<HTMLButtonElement>(null);
  const { dialogProps } = useModalDialog({
    onClose,
    initialFocus: closeButton,
  });
  return (
    <dialog
      {...dialogProps}
      onClick={guard ? undefined : dialogProps.onClick}
      className={styles.dialog}
      aria-labelledby={heading}
      data-plugin={plugin}
    >
      <div
        className={styles.panel}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id={heading} className={styles.title}>
            {title}
          </h2>
          <button
            ref={closeButton}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </header>
        <div className={styles.body}>
          {intro && <div className={styles.intro}>{intro}</div>}
          {children}
        </div>
        {footer && <footer className={styles.footer}>{footer}</footer>}
      </div>
    </dialog>
  );
}
