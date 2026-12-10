// Web "compose" links for each email service. The message is pre-filled for the visitor.
import { site } from "@/data/site";

const e = encodeURIComponent;
const to = e(site.email);
const subject = e("Project enquiry");
const body = e("Hi Kydo,\n\nWhat I need built:\n\nWhen I want to start:\n\nThanks");
const query = `to=${to}&subject=${subject}&body=${body}`;

export const mailProviders = [
  { name: "Gmail", url: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}` },
  { name: "Outlook", url: `https://outlook.live.com/mail/0/deeplink/compose?${query}` },
  { name: "Office 365", url: `https://outlook.office.com/mail/deeplink/compose?${query}` },
  { name: "Yahoo Mail", url: `https://compose.mail.yahoo.com/?${query}` },
  { name: "Proton Mail", url: `https://mail.proton.me/u/0/inbox#mailto=${e(`mailto:${site.email}?subject=${subject}&body=${body}`)}` },
];
