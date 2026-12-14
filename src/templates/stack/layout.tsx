import type { TemplateModule } from "@/extension";
import { appearanceOf } from "./data";
import { fontVariables } from "./fonts";
import s from "./stack.module.css";
import "./shell.css";

const Layout: TemplateModule["Layout"] = ({ children, context, slots }) => (
  <div
    className={`${s.shell} ${fontVariables}`}
    data-stack-appearance={appearanceOf(context)}
  >
    <div className={s.page}>{children}</div>
    {slots.languages}
    {slots.footer}
    {slots.floating}
  </div>
);
export default Layout;

/** The dark page (--st-bg in shell.css) wherever Stack draws it: always with
 * the dark appearance, in a dark colour scheme with the automatic one. */
export const browserColors: TemplateModule["browserColors"] = (context) => {
  const appearance = appearanceOf(context);
  if (appearance === "dark") return { light: "#111111", dark: "#111111" };
  return appearance === "auto" ? { dark: "#111111" } : {};
};
