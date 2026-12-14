import { siteLanguage } from "@/lib/site-language";

/** Wording the business forms share: field errors, sending states and the
 * privacy notice. Each plugin adds its own labels on top. */
const copy = {
  en: {
    required: "Required",
    optional: "optional",
    invalidEmail: "Enter an email address such as name@example.com.",
    invalidPhone: "Enter a phone number, with the country code if abroad.",
    tooLong: "Shorten this to {max} characters.",
    fixErrors: "Check the highlighted fields.",
    sending: "Sending…",
    sent: "Sent. We will get back to you soon.",
    rejected:
      "The message was not accepted. Please try again, or contact us directly.",
    network:
      "The message could not be sent. Check your connection and try again.",
    timeout:
      "No answer from the server. The message may still have arrived: before sending again, wait a moment or contact us directly.",
    unavailable: "This form cannot send right now. Please contact us directly.",
    handoffWhatsapp:
      "WhatsApp opens with your message already written: press Send there to deliver it.",
    handoffEmail:
      "Your email app opens with the message already written: press Send there to deliver it.",
    openWhatsapp: "Open WhatsApp",
    openEmail: "Open email",
    privacy: "We use these details only to answer you.",
    privacyLink: "Privacy policy",
    privacyConsent: "I have read the privacy policy.",
    close: "Close",
    again: "Send another",
  },
  it: {
    required: "Obbligatorio",
    optional: "facoltativo",
    invalidEmail: "Scrivi un indirizzo email come nome@esempio.it.",
    invalidPhone:
      "Scrivi un numero di telefono, con il prefisso internazionale se sei all'estero.",
    tooLong: "Accorcia il testo a {max} caratteri.",
    fixErrors: "Controlla i campi evidenziati.",
    sending: "Invio in corso…",
    sent: "Inviato. Ti risponderemo al più presto.",
    rejected:
      "Il messaggio non è stato accettato. Riprova oppure contattaci direttamente.",
    network:
      "Non è stato possibile inviare il messaggio. Controlla la connessione e riprova.",
    timeout:
      "Il server non ha risposto. Il messaggio potrebbe essere arrivato comunque: prima di inviarlo di nuovo, attendi un momento o contattaci direttamente.",
    unavailable:
      "Al momento questo modulo non può inviare. Contattaci direttamente.",
    handoffWhatsapp:
      "Si apre WhatsApp con il messaggio già scritto: premi Invia lì per mandarlo.",
    handoffEmail:
      "Si apre la tua app di posta con il messaggio già scritto: premi Invia lì per mandarlo.",
    openWhatsapp: "Apri WhatsApp",
    openEmail: "Apri l'email",
    privacy: "Usiamo questi dati solo per risponderti.",
    privacyLink: "Informativa privacy",
    privacyConsent: "Ho letto l'informativa privacy.",
    close: "Chiudi",
    again: "Invia un altro messaggio",
  },
  zh: {
    required: "必填",
    optional: "选填",
    invalidEmail: "请输入邮箱地址，例如 name@example.com。",
    invalidPhone: "请输入电话号码，国外号码请带国家区号。",
    tooLong: "请缩短到 {max} 个字符以内。",
    fixErrors: "请检查标出的字段。",
    sending: "正在发送…",
    sent: "已发送，我们会尽快回复你。",
    rejected: "消息未被接受。请重试，或直接联系我们。",
    network: "消息未能发送。请检查网络后重试。",
    timeout:
      "服务器没有响应。消息可能已经送达：再次发送前请稍等，或直接联系我们。",
    unavailable: "这个表单暂时无法发送，请直接联系我们。",
    handoffWhatsapp: "将打开 WhatsApp，消息已写好：在那里点发送即可。",
    handoffEmail: "将打开你的邮件应用，消息已写好：在那里点发送即可。",
    openWhatsapp: "打开 WhatsApp",
    openEmail: "打开邮件",
    privacy: "这些信息仅用于回复你。",
    privacyLink: "隐私政策",
    privacyConsent: "我已阅读隐私政策。",
    close: "关闭",
    again: "再发一条",
  },
} as const;

export type FormCopy = { -readonly [Key in keyof typeof copy.en]: string };

export function formCopy(locale: string): FormCopy {
  return copy[siteLanguage(locale)];
}
