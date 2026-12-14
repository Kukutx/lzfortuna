"use client";

import { useEffect, useEffectEvent } from "react";

/** Calls `onOpen` when the address carries `#<hash>`: on arrival, when a link
 * sets it and on history navigation. A plugin action (manifest `action`) opens
 * this way, so `https://example.com/#book` can be shared and any template can
 * link to it without knowing the plugin. */
export function useActionHash(hash: string, onOpen: () => void) {
  const open = useEffectEvent(onOpen);
  useEffect(() => {
    const check = () => {
      if (window.location.hash === `#${hash}`) open();
    };
    check();
    window.addEventListener("hashchange", check);
    window.addEventListener("popstate", check);
    return () => {
      window.removeEventListener("hashchange", check);
      window.removeEventListener("popstate", check);
    };
  }, [hash]);
}

/** Removes `#<hash>` from the address without a history entry, so the same
 * link opens the action again. */
export function clearActionHash(hash: string) {
  if (window.location.hash !== `#${hash}`) return;
  window.history.replaceState(
    window.history.state,
    "",
    window.location.pathname + window.location.search,
  );
}
