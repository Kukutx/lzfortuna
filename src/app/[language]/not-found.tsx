import type { Metadata } from "next";
import { getTemplateContext } from "@/core/template-context";
import { coreMessages } from "@/i18n/messages";
import NotFoundView from "@/site/template-not-found.generated";

export async function generateMetadata(): Promise<Metadata> {
  const { language } = await getTemplateContext();
  const messages = coreMessages(language.locale);
  return {
    title: messages.notFoundTitle,
    description: messages.notFoundDescription,
  };
}

export default async function NotFound() {
  return <NotFoundView context={await getTemplateContext()} />;
}
