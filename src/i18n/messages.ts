import { pickMessages } from "./format";

/**
 * Wording the core itself shows (not the author's content, which comes from
 * the profile and its translations). One dictionary per language; a language
 * without one falls back to English. Templates keep their own wording next to
 * their code and pick it with `pickMessages`.
 */
const en = {
  /** Accessible name of the language menu. */
  languageMenu: "Language",
  /** Site title part when the profile sets no `seo.title`. */
  roleIn: "{role} in {country}",
  siteNamePersonal: "{name} Portfolio",
  notFoundTitle: "Page Not Found",
  notFoundDescription: "The requested page could not be found.",
  /** The page shown when the root layout itself fails (global-error). */
  errorPageTitle: "Something went wrong",
  errorTitle: "The site needs another try.",
  errorDescription:
    "A top-level error interrupted the page. Retry to rebuild the app shell without losing the current URL.",
  retry: "Try again",
  backHome: "Back home",
};

export type CoreMessages = typeof en;

const it: CoreMessages = {
  languageMenu: "Lingua",
  roleIn: "{role}, {country}",
  siteNamePersonal: "Portfolio di {name}",
  notFoundTitle: "Pagina non trovata",
  notFoundDescription: "La pagina che cerchi non esiste o è stata spostata.",
  errorPageTitle: "Si è verificato un errore",
  errorTitle: "Il sito non si è caricato correttamente.",
  errorDescription:
    "Un errore ha interrotto il caricamento della pagina. Riprova: l'indirizzo resta lo stesso.",
  retry: "Riprova",
  backHome: "Torna alla home",
};

const zh: CoreMessages = {
  languageMenu: "语言",
  roleIn: "{country} · {role}",
  siteNamePersonal: "{name}的作品集",
  notFoundTitle: "页面不存在",
  notFoundDescription: "你要找的页面不存在，或者已经换了地址。",
  errorPageTitle: "出错了",
  errorTitle: "网站没能正常加载。",
  errorDescription: "页面加载时出了错。点重试会重新加载，当前地址不变。",
  retry: "重试",
  backHome: "返回首页",
};

export { format, pickMessages } from "./format";

export const coreMessages = (locale: string) =>
  pickMessages<CoreMessages>({ en, it, zh }, locale);
