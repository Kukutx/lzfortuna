"use client";

import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import type { PluginProps } from "@/extension";
import { useFloatingSurface } from "@/extension/floating-surfaces";
import { clearActionHash, useActionHash } from "@/hooks/use-action-hash";
import { buttonLabel } from "./button";
import BookingIcon from "./icon";
import { optionDefaults, type BookingOptions } from "./options.generated";
import styles from "./booking.module.css";

// The form loads when a visitor first opens it.
const BookingDialog = lazy(() => import("./dialog"));

const HASH = "book";

/** Opens the booking form from any #book link, and optionally from a Book
 * button that stays at the bottom of every page. */
function Booking({ options, context }: PluginProps<BookingOptions>) {
  const settings = { ...optionDefaults, ...options };
  const [open, setOpen] = useState(false);
  const buttonRef = useFloatingSurface(8);
  useActionHash(HASH, () => setOpen(true));
  const close = () => {
    setOpen(false);
    clearActionHash(HASH);
  };
  return (
    <>
      {settings.button === "floating" && (
        <a
          ref={buttonRef}
          href={`#${HASH}`}
          className={styles.button}
          data-plugin="booking"
          onClick={(event) => {
            event.preventDefault();
            setOpen(true);
          }}
        >
          <BookingIcon />
          <span>{buttonLabel(context.locale, settings.copy)}</span>
        </a>
      )}
      {open &&
        createPortal(
          <Suspense fallback={null}>
            <BookingDialog
              options={settings}
              context={context}
              onClose={close}
            />
          </Suspense>,
          document.body,
        )}
    </>
  );
}

export default Booking;
