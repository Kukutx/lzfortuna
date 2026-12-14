import { siteLanguage } from "@/lib/site-language";
import { BUTTON } from "./button";
import type { BookingOptions } from "./options.generated";

const copy = {
  en: {
    titleTable: "Book a table",
    titleAppointment: "Book an appointment",
    button: BUTTON.en,
    location: "Where",
    party: "People",
    partyMore: "For more than {max} people, call us.",
    service: "Service",
    date: "Day",
    time: "Time",
    noTimes: "No times left on this day. Choose another.",
    noDays: "Online booking is not open at the moment. Call us or write to us.",
    name: "Name",
    phone: "Phone",
    email: "Email",
    notes: "Requests",
    notesHintTable: "Allergies, a high chair, a table outside…",
    notesHintAppointment:
      "Who you would like to see, allergies, anything we should know…",
    submit: "Send booking request",
    subject: "Booking request",
    people: "{count} people",
    sent: "Request sent. It is confirmed once we reply.",
    confirmNote: "This is a request: we confirm it by phone or message.",
    moreDays: "More days",
    titleStay: "Request a stay",
    arrival: "Arrival",
    departure: "Departure",
    guests: "Guests",
    guestsMore: "For more than {max} guests, call us.",
    room: "Room",
    anyRoom: "No preference",
    nights: "{count} nights",
    oneNight: "1 night",
    stayLength: "Stays booked online last {min} to {max} nights.",
    arrivalOutside: "Choose an arrival day between {first} and {last}.",
    departureBefore: "Choose a day after the arrival.",
    closedOn: "We take no guests on the night of {date}. Choose other days.",
    notesHintStay: "Your arrival time, an extra bed, a pet…",
  },
  it: {
    titleTable: "Prenota un tavolo",
    titleAppointment: "Prenota un appuntamento",
    button: BUTTON.it,
    location: "Dove",
    party: "Persone",
    partyMore: "Per più di {max} persone, chiamaci.",
    service: "Servizio",
    date: "Giorno",
    time: "Orario",
    noTimes:
      "Non ci sono più orari liberi in questo giorno. Scegline un altro.",
    noDays:
      "Le prenotazioni online al momento sono chiuse. Chiamaci o scrivici.",
    name: "Nome",
    phone: "Telefono",
    email: "Email",
    notes: "Richieste",
    notesHintTable: "Allergie, seggiolone, tavolo all’aperto…",
    notesHintAppointment: "Con chi preferisci, allergie, cose utili da sapere…",
    submit: "Invia la richiesta",
    subject: "Richiesta di prenotazione",
    people: "{count} persone",
    sent: "Richiesta inviata. La prenotazione è confermata quando ti rispondiamo.",
    confirmNote:
      "È una richiesta: te la confermiamo per telefono o per messaggio.",
    moreDays: "Altri giorni",
    titleStay: "Richiedi un soggiorno",
    arrival: "Arrivo",
    departure: "Partenza",
    guests: "Ospiti",
    guestsMore: "Per più di {max} ospiti, chiamaci.",
    room: "Camera",
    anyRoom: "Nessuna preferenza",
    nights: "{count} notti",
    oneNight: "1 notte",
    stayLength: "Online si prenotano soggiorni da {min} a {max} notti.",
    arrivalOutside: "Scegli un giorno di arrivo tra il {first} e il {last}.",
    departureBefore: "Scegli un giorno successivo all’arrivo.",
    closedOn: "La notte del {date} siamo chiusi. Scegli altre date.",
    notesHintStay: "Orario di arrivo, letto aggiuntivo, animali…",
  },
  zh: {
    titleTable: "预订餐位",
    titleAppointment: "预约服务",
    button: BUTTON.zh,
    location: "门店",
    party: "人数",
    partyMore: "超过 {max} 人请致电我们。",
    service: "服务",
    date: "日期",
    time: "时间",
    noTimes: "这一天已没有可选时间，请换一天。",
    noDays: "目前暂不接受在线预约，请致电或给我们留言。",
    name: "姓名",
    phone: "电话",
    email: "邮箱",
    notes: "备注",
    notesHintTable: "过敏、儿童座椅、户外座位……",
    notesHintAppointment: "想找哪位服务人员、过敏情况或其他需要我们知道的事……",
    submit: "发送预约请求",
    subject: "预约请求",
    people: "{count} 人",
    sent: "请求已发送。我们回复确认后预约才算成功。",
    confirmNote: "这是预约请求：我们会通过电话或消息确认。",
    moreDays: "更多日期",
    titleStay: "预订住宿",
    arrival: "入住日期",
    departure: "退房日期",
    guests: "入住人数",
    guestsMore: "超过 {max} 人请致电我们。",
    room: "房间",
    anyRoom: "不限",
    nights: "{count} 晚",
    oneNight: "1 晚",
    stayLength: "在线可预订 {min} 到 {max} 晚的住宿。",
    arrivalOutside: "请选择 {first} 至 {last} 之间的入住日期。",
    departureBefore: "退房日期要晚于入住日期。",
    closedOn: "{date} 当晚我们不接待住客，请换其他日期。",
    notesHintStay: "预计到达时间、加床、携带宠物……",
  },
} as const;

export type BookingCopy = {
  -readonly [Key in keyof typeof copy.en]: string;
} & {
  title: string;
  notesHint: string;
};

export function bookingCopy(
  locale: string,
  kind: NonNullable<BookingOptions["kind"]>,
  overrides: BookingOptions["copy"] = {},
): BookingCopy {
  const base = copy[siteLanguage(locale)];
  return {
    ...base,
    title:
      kind === "table"
        ? base.titleTable
        : kind === "stay"
          ? base.titleStay
          : base.titleAppointment,
    notesHint:
      kind === "table"
        ? base.notesHintTable
        : kind === "stay"
          ? base.notesHintStay
          : base.notesHintAppointment,
    ...overrides,
  };
}
