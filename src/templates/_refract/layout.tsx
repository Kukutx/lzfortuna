import type { CSSProperties, ReactNode } from "react";
import type { TemplateContext } from "@/extension";
import { themeVariables, type StylePreset } from "./lib/scene-theme";
import "./styles.css";

export function RefractLayout({
  children,
  slots,
  style,
}: {
  children: ReactNode;
  context: TemplateContext;
  slots: { footer: ReactNode; floating: ReactNode; languages: ReactNode };
  style: StylePreset;
}) {
  return (
    <>
      <div
        className="refract-site portfolio-site"
        data-style={style}
        style={themeVariables(style) as CSSProperties}
      >
        {children}
      </div>
      {slots.languages}
      {slots.footer}
      {slots.floating}
    </>
  );
}
