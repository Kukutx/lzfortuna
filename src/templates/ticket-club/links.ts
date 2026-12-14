// How a ticket's link is printed and copied. Its own module: the line's client island needs these two, not
// the profile mapping in data.ts (or the QR encoder it uses).

/** A link as printed on the stub: no protocol, no trailing slash. */
export const shortLink = (u: string) => u.replace(/^(?:https?:\/\/|mailto:|tel:|sms:)/i, "").replace(/\/$/, "");
/** What the clipboard receives: an address for mail and phone links, the full link otherwise. */
export const copyText = (u: string) => (/^(?:mailto|tel|sms):/i.test(u) ? shortLink(u).split("?")[0] : u);
