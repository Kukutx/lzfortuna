import { siteLanguage } from "@/lib/site-language";
import type { NoticeOptions } from "./options.generated";

const copy = {
  en: { label: "Notices", close: "Close this notice" },
  it: { label: "Avvisi", close: "Chiudi l'avviso" },
  zh: { label: "通知", close: "关闭这条通知" },
};

export type NoticeCopy = (typeof copy)["en"];

export function noticeCopy(
  locale: string,
  overrides: NoticeOptions["copy"] = {},
): NoticeCopy {
  return { ...copy[siteLanguage(locale)], ...overrides };
}
