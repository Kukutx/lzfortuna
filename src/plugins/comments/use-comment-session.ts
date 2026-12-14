"use client";

import { useEffect, useRef, useState } from "react";
import type {
  CommentDraft,
  CommentService,
  CommentSession,
  ReplyTarget,
} from "./types";

type EditorState = { draft: CommentDraft; reply: ReplyTarget | null };
function validEditor(value: unknown): value is EditorState {
  if (!value || typeof value !== "object") return false;
  const { draft, reply } = value as EditorState;
  return (
    !!draft &&
    typeof draft.body === "string" &&
    typeof draft.name === "string" &&
    typeof draft.email === "string" &&
    (reply === null ||
      (!!reply &&
        typeof reply.id === "string" &&
        typeof reply.rootId === "string" &&
        typeof reply.author === "string"))
  );
}

const keyFor = (serverURL: string) => `fw:comments:session:${serverURL}`;

/** The article's address without the returned token or a fragment: the
 * address a sign-in returns to. A service that appends `?token=` to an
 * address with a fragment would put it inside the fragment instead. */
function returnAddress() {
  const url = new URL(location.href);
  url.searchParams.delete("token");
  url.hash = "";
  return url;
}

/** The sign-in this tab started from this article, while it is still valid. */
function readRedirect(serverURL: string, articleId: string) {
  const key = `${keyFor(serverURL)}:redirect`;
  const redirect = JSON.parse(sessionStorage.getItem(key) ?? "null");
  if (!redirect) return null;
  if (!(redirect.expiresAt > Date.now())) {
    sessionStorage.removeItem(key);
    return null;
  }
  return redirect.returnTo === returnAddress().href &&
    redirect.articleId === articleId
    ? (redirect as { editor?: unknown })
    : null;
}

/** True when a sign-in has just returned here (the service's `?token=`) or
 * one started from this article is still pending: the discussion then opens
 * at once, so the token leaves the address bar and the draft comes back
 * without the reader scrolling down to it. */
export function returningFromLogin(serverURL: string, articleId: string) {
  try {
    return (
      new URL(location.href).searchParams.has("token") ||
      readRedirect(serverURL, articleId) !== null
    );
  } catch {
    return false;
  }
}

/** Same-tab login works with strict COOP headers and mobile popup blockers. */
export function useCommentSession(
  serverURL: string,
  lang: string,
  service: CommentService,
  enabled: boolean,
  articleId: string,
  restoreEditor: (editor: EditorState) => void,
) {
  const [session, setSession] = useState<CommentSession | null>(null);
  const [error, setError] = useState<"storage" | "login" | null>(null);
  const pending = useRef<AbortController | null>(null);
  const resumed = useRef<{ token?: string; editor?: EditorState } | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    pending.current = controller;
    const key = keyFor(serverURL);
    let token: string | undefined;
    let editor: EditorState | undefined;
    // A returned token is a bearer credential: it never stays in the address
    // (history, a copied link), even when it is not accepted.
    const address = new URL(location.href);
    const returnedToken = address.searchParams.get("token");
    if (returnedToken !== null) {
      address.searchParams.delete("token");
      history.replaceState(history.state, "", address.href);
    }
    if (!resumed.current)
      try {
        const stored = JSON.parse(sessionStorage.getItem(key) ?? "null");
        const redirect = readRedirect(serverURL, articleId);
        if (redirect) {
          sessionStorage.removeItem(`${key}:redirect`);
          editor = validEditor(redirect.editor) ? redirect.editor : undefined;
          if (returnedToken) token = returnedToken;
        } else if (
          stored?.expiresAt > Date.now() &&
          typeof stored.token === "string"
        )
          token = stored.token;
      } catch {
        /* Storage can be unavailable; guest comments remain functional. */
      }
    if (!resumed.current) resumed.current = { token, editor };
    ({ token, editor } = resumed.current);
    void (async () => {
      try {
        const verified = token
          ? await service.authenticate(token, controller.signal)
          : null;
        if (controller.signal.aborted) return;
        if (editor) restoreEditor(editor);
        resumed.current = { token };
        if (verified) {
          setSession(verified);
          setError(null);
          try {
            sessionStorage.setItem(
              key,
              JSON.stringify({ ...verified, expiresAt: Date.now() + 3600000 }),
            );
          } catch {
            /* Keep the current in-memory session. */
          }
        }
      } catch {
        if (controller.signal.aborted) return;
        if (editor) restoreEditor(editor);
        resumed.current = {};
        setSession(null);
        setError("login");
        try {
          sessionStorage.removeItem(key);
        } catch {
          /* Best effort. */
        }
      }
    })();
    return () => controller.abort();
  }, [serverURL, lang, service, enabled, articleId, restoreEditor]);

  function login(editor: EditorState) {
    if (!enabled) return;
    try {
      const returnTo = returnAddress();
      sessionStorage.setItem(
        `${keyFor(serverURL)}:redirect`,
        JSON.stringify({
          returnTo: returnTo.href,
          articleId,
          editor,
          expiresAt: Date.now() + 600000,
        }),
      );
      const url = new URL(
        "ui/login",
        serverURL.endsWith("/") ? serverURL : `${serverURL}/`,
      );
      url.searchParams.set("lng", lang);
      url.searchParams.set("redirect", returnTo.href);
      location.assign(url.href);
    } catch {
      setError("storage");
    }
  }
  function logout() {
    pending.current?.abort();
    resumed.current = {};
    setSession(null);
    try {
      sessionStorage.removeItem(keyFor(serverURL));
    } catch {
      /* Guest mode requires no storage. */
    }
  }
  return { session: enabled ? session : null, error, login, logout };
}
