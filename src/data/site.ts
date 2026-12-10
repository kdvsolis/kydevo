// Edit this file to change your name, contact details and links across the whole site.
export const site = {
  name: "Kydevo",
  person: "Kydo Solis",
  fullName: "Kyle Dominic V. Solis",
  role: "Independent software developer",
  email: "kdvsolis@gmail.com",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once you have a domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Web apps, mobile apps, websites and automation for founders and small businesses, built by one senior developer working remotely.",
  links: {
    github: "https://github.com/kdvsolis",
    linkedin: "https://linkedin.com/in/kydosolis",
    videos: "https://www.loom.com/share/a5fe9b8c33064e168dc110079af76992",
    resume: "https://1drv.ms/b/c/486dd11194615464/IQD5JrerecdTR5_83eOQj1hpAVcy-5guL-Z-4WyR88BuiEE?e=e64zd4",
  },
  // Shown with WhatsApp and Viber buttons. Use the full international format.
  phones: [
    { display: "+63 905 430 2834", number: "639054302834" },
    { display: "+34 661 166 853", number: "34661166853" },
  ],
  chatMessage: "Hi Kydo, I'd like to ask about a project.",
  introVideoId: "763e882687a34b54a34787135507fdff",
  nav: [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
