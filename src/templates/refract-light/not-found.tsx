import type { TemplateModule } from "@/extension";
import { RefractNotFound } from "@/templates/_refract/not-found";

const NotFound: NonNullable<TemplateModule["NotFound"]> = (props) => (
  <RefractNotFound {...props} style="light" />
);
export default NotFound;
