import { siteLanguage } from "@/lib/site-language";
import type { ContactFormOptions } from "./options.generated";

const copy = {
  en: {
    title: "Write to us",
    name: "Name",
    email: "Email",
    phone: "Phone",
    topic: "About",
    location: "Which location",
    message: "Message",
    messageHint: "",
    submit: "Send message",
    subject: "Message from the website",
    contactNeeded: "Leave an email address or a phone number so we can answer.",
    anyLocation: "Any",
  },
  it: {
    title: "Scrivici",
    name: "Nome",
    email: "Email",
    phone: "Telefono",
    topic: "Argomento",
    location: "Quale sede",
    message: "Messaggio",
    messageHint: "",
    submit: "Invia messaggio",
    subject: "Messaggio dal sito",
    contactNeeded:
      "Lascia un indirizzo email o un numero di telefono per poterti rispondere.",
    anyLocation: "Indifferente",
  },
  zh: {
    title: "给我们留言",
    name: "姓名",
    email: "邮箱",
    phone: "电话",
    topic: "主题",
    location: "哪家门店",
    message: "留言",
    messageHint: "",
    submit: "发送留言",
    subject: "来自网站的留言",
    contactNeeded: "请留下邮箱或电话，方便我们回复你。",
    anyLocation: "都可以",
  },
} as const;

export type ContactCopy = { -readonly [Key in keyof typeof copy.en]: string };

export function contactCopy(
  locale: string,
  overrides: ContactFormOptions["copy"] = {},
): ContactCopy {
  return { ...copy[siteLanguage(locale)], ...overrides };
}
