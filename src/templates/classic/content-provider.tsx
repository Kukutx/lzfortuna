"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ClassicContent } from "./content";

const ClassicContentContext = createContext<ClassicContent | null>(null);

/** Gives Classic's client sections the page's content (see content.ts). */
export function ClassicContentProvider({
  value,
  children,
}: {
  value: ClassicContent;
  children: ReactNode;
}) {
  return <ClassicContentContext value={value}>{children}</ClassicContentContext>;
}

export function useClassicContent(): ClassicContent {
  const content = useContext(ClassicContentContext);
  if (!content)
    throw new Error(
      "Classic's sections render inside ClassicContentProvider (home-page.tsx).",
    );
  return content;
}
