import type { TemplateModule } from "@/extension";
import "./shell.css";

const Layout: TemplateModule["Layout"] = ({ children, slots }) => (
  <>
    {children}
    {slots.languages}
    {slots.footer}
    {slots.floating}
  </>
);
export default Layout;
