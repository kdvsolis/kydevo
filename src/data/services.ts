export type Service = {
  slug: string;
  kicker: string;
  title: string;
  outcome: string;
  summary: string;
  includes: string[];
  tools: string;
};

export const services: Service[] = [
  {
    slug: "web-app",
    kicker: "Web product",
    title: "Web products and first versions",
    outcome: "A product your first customers can sign in to.",
    summary: "Accounts, the screens people use, the database and API behind them, and a deployment. The idea becomes something a customer can open.",
    includes: ["Accounts and sign-in", "Dashboards and admin screens", "Database and API", "Deployment"],
    tools: "Next.js, React, Vue, FastAPI, Django, Node.js, .NET, PostgreSQL, Supabase",
  },
  {
    slug: "mobile-app",
    kicker: "Mobile",
    title: "Mobile apps",
    outcome: "An app on the phones your customers already carry.",
    summary: "iOS and Android from a shared codebase, including apps that read health data or talk to a Bluetooth device.",
    includes: ["Shared codebase for both platforms", "Backend for your app data", "Bluetooth device pairing", "Store release preparation"],
    tools: ".NET MAUI, Flutter, React Native",
  },
  {
    slug: "automation",
    kicker: "AI and automation",
    title: "Automation and AI",
    outcome: "Repetitive work handed to software.",
    summary: "Sorting email, moving data between the tools you already pay for, and putting a model to work where a person should not have to be.",
    includes: ["Workflow automation", "AI sorting and summaries", "Connections between your tools", "Web data collection"],
    tools: "n8n, OpenAI API, Gemini API, LangChain, Python",
  },
  {
    slug: "backend",
    kicker: "Backend",
    title: "APIs and existing systems",
    outcome: "A backend that stays fast once people actually use it.",
    summary: "New features on a system you already have, a third-party service connected properly, or pages that got slow as the data grew.",
    includes: ["REST and GraphQL APIs", "Payment and partner integrations", "Query tuning and caching", "CI/CD pipelines"],
    tools: "Python, Node.js, C# / .NET, Redis, Docker, AWS, Azure, GCP",
  },
  {
    slug: "website",
    kicker: "Site and shop",
    title: "Business websites and online shops",
    outcome: "A site that explains the offer and makes it easy to act.",
    summary: "A fast site for customers who need to understand what you do, reach you, or buy.",
    includes: ["Mobile-friendly pages", "Contact and enquiry forms", "Online store setup", "Hosting and domain setup"],
    tools: "Next.js, WordPress, WooCommerce, Vercel",
  },
  {
    slug: "iot",
    kicker: "Connected product",
    title: "IoT and embedded",
    outcome: "Firmware and a companion app, when the product is physical.",
    summary: "The software inside a device, the Bluetooth link, and the phone app that goes with it.",
    includes: ["Microcontroller firmware", "Bluetooth communication", "Raspberry Pi and Arduino prototypes", "Companion mobile apps"],
    tools: "C, C++, ARM Cortex-M, RTOS, BLE",
  },
];
