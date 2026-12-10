export type Service = {
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  tools: string;
};

export const services: Service[] = [
  {
    slug: "web-app",
    title: "Web apps and MVPs",
    summary: "Turn an idea into a working product your first users can sign in to.",
    includes: ["Accounts and sign-in", "Dashboards and admin screens", "Database and API", "Deployment"],
    tools: "Next.js, React, Vue, FastAPI, Django, Node.js, .NET, PostgreSQL, Supabase",
  },
  {
    slug: "website",
    title: "Business websites and online shops",
    summary: "A fast site that explains what you do and makes it easy for customers to reach you or buy.",
    includes: ["Mobile-friendly pages", "Contact and enquiry forms", "Online store setup", "Hosting and domain setup"],
    tools: "Next.js, WordPress, WooCommerce, Vercel",
  },
  {
    slug: "mobile-app",
    title: "Mobile apps",
    summary: "Android and iOS apps, including ones that talk to wearables and other devices.",
    includes: ["Shared codebase for both platforms", "Backend for your app data", "Bluetooth device pairing", "Store release preparation"],
    tools: ".NET MAUI, Flutter, React Native",
  },
  {
    slug: "automation",
    title: "Automation and AI",
    summary: "Hand repetitive work such as sorting email or moving data between tools to software.",
    includes: ["Workflow automation", "AI sorting and summaries", "Connections between your tools", "Web data collection"],
    tools: "n8n, OpenAI API, Gemini API, LangChain, Python",
  },
  {
    slug: "backend",
    title: "APIs and backend fixes",
    summary: "Add features to an existing system, connect a third-party service, or speed up slow pages.",
    includes: ["REST and GraphQL APIs", "Payment and partner integrations", "Query tuning and caching", "CI/CD pipelines"],
    tools: "Python, Node.js, C# / .NET, Redis, Docker, AWS, Azure, GCP",
  },
  {
    slug: "iot",
    title: "IoT and embedded",
    summary: "Firmware and companion apps for physical products.",
    includes: ["Microcontroller firmware", "Bluetooth communication", "Raspberry Pi and Arduino prototypes", "Companion mobile apps"],
    tools: "C, C++, ARM Cortex-M, RTOS, BLE",
  },
];
