import type { TemplateModule } from "@/extension";
import { RefractLayout } from "@/templates/_refract/layout";
import { openingBackground } from "@/templates/_refract/lib/scene-theme";

const Layout: TemplateModule["Layout"] = (props) => (
  <RefractLayout {...props} style="dark" />
);
export default Layout;

/** The warm dark opening in both colour schemes. */
export const browserColors: TemplateModule["browserColors"] = () => {
  const color = openingBackground("dark");
  return { light: color, dark: color };
};
