import { siteLanguage, type SiteLanguage } from "@/lib/site-language";

/** Interface wording around the shop's own content. Italian is the original
 * site's text; English and Chinese follow the same plain, friendly register.
 * The site locale picks one, and the author's `labels` option overrides any
 * entry. */
const it = {
  skipToContent: "Vai al contenuto",
  mainNavigation: "Navigazione principale",
  mobileNavigation: "Navigazione mobile",
  footerNavigation: "Navigazione a piè di pagina",
  quickContact: "Contatti rapidi",
  openMenu: "Apri il menu",
  closeMenu: "Chiudi il menu",
  topOfPage: "Inizio pagina",
  backToHomeLabel: "Torna alla home",
  navServices: "Servizi",
  navStores: "Negozi",
  navServicesPage: "Sartoria",
  navCatalogPage: "Prodotti",
  navContact: "Contatti",
  navWriting: "Notizie",
  whatsapp: "WhatsApp",
  whatsappCta: "Scrivici su WhatsApp",
  call: "Chiama",
  email: "Scrivici",
  whereLink: "Dove siamo e orari ↓",
  quickTitle: "Come possiamo aiutarti?",
  quickIntro:
    "Tocca una voce: si apre WhatsApp con il messaggio già pronto. Ti basta completarlo e inviarlo.",
  quickCta: "Scrivi su WhatsApp →",
  servicesTitle: "I nostri servizi",
  catalogLink: "Vedi cosa trovi in negozio →",
  servicesLink: "Vedi i prezzi delle riparazioni →",
  storesTitle: "Dove trovarci",
  storesIntro: "",
  findHere: "Cosa trovi",
  hours: "Orario",
  address: "Indirizzo",
  phone: "Telefono",
  addressPending: "Indirizzo disponibile su richiesta",
  mapName: "Su Google Maps: «{name}»",
  statusOpen: "Aperto ora · chiude alle {time}",
  statusOpensLater: "Chiuso ora · apre alle {time}",
  statusReopens: "Chiuso ora · riapre {day} alle {time}",
  statusClosedToday: "Oggi chiuso · riapre {day} alle {time}",
  tomorrow: "domani",
  directions: "Indicazioni",
  inquire: "Scrivici",
  inquireMessage: "Buongiorno, ho una domanda per il negozio di {city}: ",
  contactTitle: "Parliamone",
  contactText:
    "Hai una domanda, cerchi un prodotto o vuoi passare in negozio? Scrivici su WhatsApp o chiamaci: ti rispondiamo noi.",
  follow: "Seguici anche su",
  phoneAndWhatsapp: "Telefono e WhatsApp:",
  phoneOnly: "Telefono:",
  whatsappOnly: "WhatsApp:",
  backHome: "← Home",
  backHomeFooter: "← Torna alla home",
  catalogEyebrow: "Il nostro emporio",
  categoriesEyebrow: "Cosa puoi trovare",
  categoriesTitle: "Le nostre categorie",
  categoriesIntro:
    "Qui trovi una panoramica dei prodotti. L’assortimento cambia nel tempo: per un articolo specifico, chiedici informazioni.",
  catalogCtaTitle: "Cerchi qualcosa in particolare?",
  catalogCtaText:
    "Chiamaci o mandaci un messaggio. Ti aiutiamo a capire se l’articolo che cerchi è disponibile in negozio, senza ordini online.",
  askAvailability: "Chiedi se è disponibile",
  availabilityMessage: "Buongiorno, vorrei sapere se avete disponibile: ",
  servicesEyebrow: "Sartoria",
  askPrice: "Chiedi un prezzo su WhatsApp",
  priceMessage: "Buongiorno, vorrei sapere il prezzo per sistemare questo capo: ",
  stepsTitle: "Come funziona",
  whichStore: "In quale negozio?",
  priceListEyebrow: "Listino prezzi",
  priceListTitle: "Prezzi indicativi",
  priceListAside: "Il prezzo definitivo si conferma dopo aver valutato il capo.",
  priceNoteLabel: "Nota sui prezzi.",
  priceNote:
    "Sono prezzi indicativi: il costo può cambiare in base al tessuto e al lavoro necessario. Ti diciamo sempre il prezzo prima di iniziare.",
  servicesCtaTitle: "Hai un capo da sistemare?",
  servicesCtaText:
    "Raccontaci di cosa hai bisogno. Per informazioni e appuntamenti contattaci direttamente, senza moduli o ordini online.",
  notFoundEyebrow: "Errore 404",
  notFoundTitle: "Pagina non trovata",
  notFoundText:
    "L’indirizzo potrebbe essere cambiato. Torna alla home oppure scrivici su WhatsApp.",
  notFoundHome: "Torna alla home",
  allArticles: "Tutti gli articoli",
  allTopics: "Tutti",
  articleTopics: "Argomenti",
  noArticles: "Ancora nessun articolo.",
  minRead: "min di lettura",
  onThisPage: "In questa pagina",
  backToTop: "Torna su ↑",
};

export type BottegaCopy = typeof it;

const en: BottegaCopy = {
  skipToContent: "Skip to content",
  mainNavigation: "Main navigation",
  mobileNavigation: "Mobile navigation",
  footerNavigation: "Footer navigation",
  quickContact: "Quick contact",
  openMenu: "Open the menu",
  closeMenu: "Close the menu",
  topOfPage: "Top of the page",
  backToHomeLabel: "Back to the home page",
  navServices: "Services",
  navStores: "Shops",
  navServicesPage: "Prices",
  navCatalogPage: "Products",
  navContact: "Contact",
  navWriting: "News",
  whatsapp: "WhatsApp",
  whatsappCta: "Message us on WhatsApp",
  call: "Call",
  email: "Write to us",
  whereLink: "Where we are and opening hours ↓",
  quickTitle: "How can we help?",
  quickIntro:
    "Tap an option: WhatsApp opens with the message already written. Just finish it and send.",
  quickCta: "Message on WhatsApp →",
  servicesTitle: "Our services",
  catalogLink: "See what you’ll find in store →",
  servicesLink: "See the prices →",
  storesTitle: "Where to find us",
  storesIntro: "",
  findHere: "What you’ll find",
  hours: "Opening hours",
  address: "Address",
  phone: "Phone",
  addressPending: "Address available on request",
  mapName: "On Google Maps: “{name}”",
  statusOpen: "Open now · closes at {time}",
  statusOpensLater: "Closed now · opens at {time}",
  statusReopens: "Closed now · reopens {day} at {time}",
  statusClosedToday: "Closed today · reopens {day} at {time}",
  tomorrow: "tomorrow",
  directions: "Directions",
  inquire: "Message us",
  inquireMessage: "Hello, I have a question for the {city} shop: ",
  contactTitle: "Let’s talk",
  contactText:
    "Have a question, looking for a product or want to drop by? Message us on WhatsApp or call us: we’ll answer you ourselves.",
  follow: "Also on",
  phoneAndWhatsapp: "Phone and WhatsApp:",
  phoneOnly: "Phone:",
  whatsappOnly: "WhatsApp:",
  backHome: "← Home",
  backHomeFooter: "← Back to home",
  catalogEyebrow: "Our shop",
  categoriesEyebrow: "What you can find",
  categoriesTitle: "Our categories",
  categoriesIntro:
    "An overview of what we sell. The range changes over time: for a specific item, just ask us.",
  catalogCtaTitle: "Looking for something in particular?",
  catalogCtaText:
    "Call us or send us a message. We’ll tell you whether the item you want is in store, with no online orders.",
  askAvailability: "Ask if it’s available",
  availabilityMessage: "Hello, I’d like to know if you have: ",
  servicesEyebrow: "Services",
  askPrice: "Ask for a price on WhatsApp",
  priceMessage: "Hello, I’d like to know the price for this job: ",
  stepsTitle: "How it works",
  whichStore: "Which shop?",
  priceListEyebrow: "Price list",
  priceListTitle: "Indicative prices",
  priceListAside: "The final price is confirmed once we have seen the item.",
  priceNoteLabel: "About the prices.",
  priceNote:
    "These prices are indicative: the cost can change with the material and the work needed. We always tell you the price before we start.",
  servicesCtaTitle: "Have something that needs fixing?",
  servicesCtaText:
    "Tell us what you need. For information and appointments contact us directly, with no forms or online orders.",
  notFoundEyebrow: "Error 404",
  notFoundTitle: "Page not found",
  notFoundText:
    "The address may have changed. Go back to the home page or message us on WhatsApp.",
  notFoundHome: "Back to home",
  allArticles: "All articles",
  allTopics: "All",
  articleTopics: "Topics",
  noArticles: "No articles yet.",
  minRead: "min read",
  onThisPage: "On this page",
  backToTop: "Back to top ↑",
};

const zh: BottegaCopy = {
  skipToContent: "跳到正文",
  mainNavigation: "主导航",
  mobileNavigation: "手机导航",
  footerNavigation: "页脚导航",
  quickContact: "快速联系",
  openMenu: "打开菜单",
  closeMenu: "关闭菜单",
  topOfPage: "回到页首",
  backToHomeLabel: "返回首页",
  navServices: "服务",
  navStores: "门店",
  navServicesPage: "价目",
  navCatalogPage: "商品",
  navContact: "联系我们",
  navWriting: "动态",
  whatsapp: "WhatsApp",
  whatsappCta: "WhatsApp 联系我们",
  call: "致电",
  email: "发邮件",
  whereLink: "门店地址与营业时间 ↓",
  quickTitle: "有什么可以帮您？",
  quickIntro: "点一项即可打开 WhatsApp，消息已经写好开头，补充后发送就行。",
  quickCta: "用 WhatsApp 发送 →",
  servicesTitle: "我们的服务",
  catalogLink: "看看店里有什么 →",
  servicesLink: "查看价目 →",
  storesTitle: "门店位置",
  storesIntro: "",
  findHere: "店内商品",
  hours: "营业时间",
  address: "地址",
  phone: "电话",
  addressPending: "地址可来电询问",
  mapName: "在 Google 地图上搜索：“{name}”",
  statusOpen: "营业中 · {time} 打烊",
  statusOpensLater: "休息中 · {time} 开门",
  statusReopens: "休息中 · {day} {time} 开门",
  statusClosedToday: "今日休息 · {day} {time} 开门",
  tomorrow: "明天",
  directions: "路线",
  inquire: "咨询",
  inquireMessage: "您好，我想咨询{city}店：",
  contactTitle: "联系我们",
  contactText:
    "有问题、想找某件商品，或想到店看看？用 WhatsApp 给我们留言或直接来电，由我们亲自回复。",
  follow: "也可以关注",
  phoneAndWhatsapp: "电话和 WhatsApp：",
  phoneOnly: "电话：",
  whatsappOnly: "WhatsApp：",
  backHome: "← 首页",
  backHomeFooter: "← 返回首页",
  catalogEyebrow: "店内商品",
  categoriesEyebrow: "能买到什么",
  categoriesTitle: "商品分类",
  categoriesIntro: "这里是店内商品的概览。货品会随时间调整，想找具体商品请直接问我们。",
  catalogCtaTitle: "在找特定的商品？",
  catalogCtaText: "来电或留言，我们告诉您店里有没有货。本店不接网上订单。",
  askAvailability: "问问有没有货",
  availabilityMessage: "您好，我想问一下有没有：",
  servicesEyebrow: "服务",
  askPrice: "用 WhatsApp 询价",
  priceMessage: "您好，我想问一下这件活的价格：",
  stepsTitle: "流程",
  whichStore: "哪家门店？",
  priceListEyebrow: "价目表",
  priceListTitle: "参考价格",
  priceListAside: "最终价格在看过实物后确认。",
  priceNoteLabel: "关于价格：",
  priceNote: "以上为参考价，实际费用会因材料和工作量有所不同。开始之前我们一定先告诉您价格。",
  servicesCtaTitle: "有东西需要修改或修补？",
  servicesCtaText: "告诉我们您的需求。咨询和预约请直接联系我们，无需填表，也不接网上订单。",
  notFoundEyebrow: "404 错误",
  notFoundTitle: "找不到这个页面",
  notFoundText: "地址可能已经变了。请返回首页，或用 WhatsApp 联系我们。",
  notFoundHome: "返回首页",
  allArticles: "全部文章",
  allTopics: "全部",
  articleTopics: "话题",
  noArticles: "暂无文章。",
  minRead: "分钟阅读",
  onThisPage: "本页目录",
  backToTop: "回到顶部 ↑",
};

export type QuickAction = { title: string; detail: string; message: string };
export type Step = { title: string; detail: string };

const quickActions: Record<SiteLanguage, { availability: QuickAction; price: QuickAction; visit: QuickAction }> = {
  it: {
    availability: {
      title: "Avete questo articolo?",
      detail: "Chiedi se un prodotto è disponibile, anche con una foto.",
      message: "Buongiorno, vorrei sapere se avete disponibile: ",
    },
    price: {
      title: "Quanto costa sistemare un capo?",
      detail: "Descrivi il lavoro o manda una foto del capo.",
      message: "Buongiorno, vorrei sapere il prezzo per sistemare questo capo: ",
    },
    visit: {
      title: "Vorrei passare in negozio",
      detail: "Fissa una prova, un ritiro o una consegna.",
      message: "Buongiorno, vorrei passare in negozio per ",
    },
  },
  en: {
    availability: {
      title: "Do you have this item?",
      detail: "Ask whether a product is in stock, even with a photo.",
      message: "Hello, I’d like to know if you have: ",
    },
    price: {
      title: "How much does a repair cost?",
      detail: "Describe the job or send a photo of the item.",
      message: "Hello, I’d like to know the price for this job: ",
    },
    visit: {
      title: "I’d like to come by",
      detail: "Book a fitting, a pick-up or a delivery.",
      message: "Hello, I’d like to come to the shop to ",
    },
  },
  zh: {
    availability: {
      title: "有这件商品吗？",
      detail: "问问某件商品有没有货，也可以发照片。",
      message: "您好，我想问一下有没有：",
    },
    price: {
      title: "修改一件衣物要多少钱？",
      detail: "描述一下要做的活，或发一张衣物的照片。",
      message: "您好，我想问一下这件活的价格：",
    },
    visit: {
      title: "我想到店",
      detail: "约个时间试穿、取件或送件。",
      message: "您好，我想到店",
    },
  },
};

const steps: Record<SiteLanguage, Step[]> = {
  it: [
    {
      title: "Portaci il capo",
      detail:
        "Passa in negozio, oppure mandaci prima una foto su WhatsApp e raccontaci cosa vuoi sistemare.",
    },
    {
      title: "Ti diciamo prezzo e tempi",
      detail:
        "Guardiamo il capo insieme e ti confermiamo il prezzo prima di iniziare il lavoro.",
    },
    {
      title: "Ritiri il capo sistemato",
      detail: "Ti avvisiamo quando è pronto: passi in negozio e lo ritiri.",
    },
  ],
  en: [
    {
      title: "Bring us the item",
      detail:
        "Drop by the shop, or first send us a photo on WhatsApp and tell us what you need.",
    },
    {
      title: "We tell you price and timing",
      detail:
        "We look at it together and confirm the price before we start the work.",
    },
    {
      title: "Pick it up",
      detail: "We let you know when it is ready: come by the shop and collect it.",
    },
  ],
  zh: [
    {
      title: "把衣物带来",
      detail: "直接到店，或先用 WhatsApp 发张照片，说说想怎么改。",
    },
    {
      title: "告诉您价格和时间",
      detail: "我们一起看过衣物，开工前先确认价格。",
    },
    {
      title: "取回改好的衣物",
      detail: "做好后我们通知您，到店取件即可。",
    },
  ],
};

export type BottegaOptions = {
  labels?: Partial<BottegaCopy>;
  quickActions?: QuickAction[];
  steps?: Step[];
  wordmark?: "split" | "plain";
  separateGroup?: string;
  catalogPath?: string;
  servicesPath?: string;
};

const language = siteLanguage;
const COPY: Record<SiteLanguage, BottegaCopy> = { it, en, zh };

export function bottegaCopy(locale: string, labels?: Partial<BottegaCopy>): BottegaCopy {
  return { ...COPY[language(locale)], ...labels };
}

/** Default help entries; the repair-price one only when there is a price list. */
export function defaultQuickActions(locale: string, hasServices: boolean): QuickAction[] {
  const set = quickActions[language(locale)];
  return hasServices
    ? [set.availability, set.price, set.visit]
    : [set.availability, set.visit];
}

export function defaultSteps(locale: string): Step[] {
  return steps[language(locale)];
}
