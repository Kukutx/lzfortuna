import type { ConsentCategory } from "@/extension/consent";
import { listOf, siteLanguage } from "@/lib/site-language";
import type { ConsentOptions } from "./options.generated";

const copy = {
  en: {
    title: "Cookies on this site",
    text: "We use technical cookies, which the site needs to work. With your consent we would also use cookies for {categories}. You can change your mind at any time.",
    closeNote: "Closing this notice with the X keeps only the technical ones.",
    accept: "Accept all",
    reject: "Reject all",
    customize: "Customise",
    save: "Save choices",
    close: "Close and continue with technical cookies only",
    policy: "Cookie policy",
    preferencesTitle: "Cookie preferences",
    preferencesIntro:
      "Choose which optional cookies and services this site may use. Technical ones are always on, because the site cannot work without them.",
    necessaryTitle: "Technical",
    necessaryText: "Keep the site working and remember this choice.",
    analyticsTitle: "Statistics",
    analyticsText:
      "Count visits and pages anonymously, so we can see what is useful.",
    mediaTitle: "External content",
    mediaText:
      "Maps, videos and booking services run by other companies, which may set cookies of their own.",
    marketingTitle: "Marketing",
    marketingText:
      "Measure advertising and show offers that match your interests.",
    alwaysOn: "Always on",
    reopen: "Review your cookie choices",
    saved: "Your choices are saved.",
  },
  it: {
    title: "Cookie su questo sito",
    text: "Usiamo cookie tecnici, necessari al funzionamento del sito. Con il tuo consenso useremmo anche cookie per {categories}. Puoi cambiare idea in qualsiasi momento.",
    closeNote:
      "Chiudendo questo avviso con la X continui solo con i cookie tecnici.",
    accept: "Accetta tutti",
    reject: "Rifiuta tutti",
    customize: "Personalizza",
    save: "Salva le scelte",
    close: "Chiudi e continua solo con i cookie tecnici",
    policy: "Informativa sui cookie",
    preferencesTitle: "Preferenze sui cookie",
    preferencesIntro:
      "Scegli quali cookie e servizi facoltativi può usare questo sito. Quelli tecnici restano sempre attivi, perché senza di loro il sito non funziona.",
    necessaryTitle: "Tecnici",
    necessaryText: "Fanno funzionare il sito e ricordano questa scelta.",
    analyticsTitle: "Statistiche",
    analyticsText:
      "Contano visite e pagine in forma anonima, per capire cosa è utile.",
    mediaTitle: "Contenuti esterni",
    mediaText:
      "Mappe, video e servizi di prenotazione gestiti da altre aziende, che possono impostare cookie propri.",
    marketingTitle: "Marketing",
    marketingText:
      "Misurano la pubblicità e mostrano offerte in linea con i tuoi interessi.",
    alwaysOn: "Sempre attivi",
    reopen: "Rivedi le tue scelte sui cookie",
    saved: "Scelte salvate.",
  },
  zh: {
    title: "本站使用 Cookie",
    text: "我们使用网站运行所必需的技术性 Cookie。经你同意后，我们还会把 Cookie 用于{categories}。你可以随时更改选择。",
    closeNote: "点 X 关闭此提示，即只保留技术性 Cookie。",
    accept: "全部接受",
    reject: "全部拒绝",
    customize: "自定义",
    save: "保存选择",
    close: "关闭，仅使用技术性 Cookie",
    policy: "Cookie 政策",
    preferencesTitle: "Cookie 设置",
    preferencesIntro:
      "选择本站可以使用哪些可选的 Cookie 和服务。技术性 Cookie 始终开启，因为没有它们网站无法运行。",
    necessaryTitle: "技术性",
    necessaryText: "保证网站正常运行，并记住你的这次选择。",
    analyticsTitle: "统计",
    analyticsText: "匿名统计访问量和页面浏览，帮助我们了解哪些内容有用。",
    mediaTitle: "外部内容",
    mediaText:
      "由其他公司提供的地图、视频和预约服务，它们可能设置自己的 Cookie。",
    marketingTitle: "营销",
    marketingText: "衡量广告效果，并展示符合你兴趣的优惠。",
    alwaysOn: "始终开启",
    reopen: "修改 Cookie 选择",
    saved: "已保存你的选择。",
  },
} as const;

export type ConsentCopy = { -readonly [Key in keyof typeof copy.en]: string };

export function consentCopy(
  locale: string,
  overrides: ConsentOptions["copy"] = {},
): ConsentCopy {
  return { ...copy[siteLanguage(locale)], ...overrides };
}

export function categoryTitle(text: ConsentCopy, category: ConsentCategory) {
  return text[`${category}Title`];
}

export function categoryText(text: ConsentCopy, category: ConsentCategory) {
  return text[`${category}Text`];
}

/** The banner's sentence with the category names in the site's language. */
export function bannerText(
  text: ConsentCopy,
  categories: readonly ConsentCategory[],
  locale: string,
) {
  const names = categories.map((category) =>
    categoryTitle(text, category).toLocaleLowerCase(locale),
  );
  return text.text.replace("{categories}", listOf(names, locale));
}
