import Home from "@/site/template-home.generated";
import { getTemplateContext } from "@/core/template-context";

export default async function Page() {
  return <Home context={await getTemplateContext()} />;
}
