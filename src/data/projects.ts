export type Project = {
  slug: string;
  title: string;
  kind: "In production" | "Automation" | "Working demo";
  /** Where and when, from the résumé or the existing site. */
  context: string;
  summary: string;
  job: string;
  result: string;
  usefulFor: string;
  highlights: string[];
  stack: string[];
  /** Full Loom share URL. */
  video?: string;
  /** Optional image in /public/work. */
  image?: string;
  /** Typographic poster when there is no image. */
  tone?: "pine" | "ink" | "brass";
  /** Hide from the all-projects listing while keeping the detail page. */
  listed?: boolean;
  live?: string;
  repo?: string;
  /** Homepage walkthrough grid. */
  walkthrough?: boolean;
  /** Homepage named-work section. */
  named?: boolean;
};

// Copy is limited to the résumé and what was already published on this site.
// Card-pooling has a walkthrough and no further public spec, so it stays short on purpose.
export const projects: Project[] = [
  {
    slug: "breathefree",
    image: "/work/breathefree.svg",
    title: "BreatheFree",
    kind: "In production",
    context: "Independent · Live",
    summary: "A quit-smoking companion people install from the browser, built around identity, cravings, and a plan for the next urge.",
    job: "Someone trying to quit needs more than a counter. The product has to meet a craving in the moment and keep a record of what triggers it.",
    result: "A live progressive web app with identity-based onboarding, craving and trigger tracking, guided breathing, milestones, and community circles.",
    usefulFor: "Founders who want a consumer product in customers' hands without building two native apps first.",
    highlights: [
      "Onboarding built around the person's identity and goals",
      "Craving-ritual tracking and trigger mapping",
      "Guided breathing, milestones, and community circles",
    ],
    stack: ["React", "Next.js", "FastAPI", "PostgreSQL", "Supabase", "Vercel"],
    video: "https://www.loom.com/share/9da0318c2832417fa23c83487b77104c",
    live: "https://habit.breathefree.shop",
    walkthrough: true,
  },
  {
    slug: "ai-triage",
    image: "/work/support-inbox-triage.svg",
    title: "AI triage pipeline",
    kind: "Automation",
    context: "Workflow automation",
    summary: "Incoming email is classified, drafted, and logged. A person is pulled in only when the result needs a review.",
    job: "Each new message needs a category, a draft reply, and a record. Duplicates should never reach the model, and uncertain mail should go to a person.",
    result: "An n8n pipeline that normalises mail, drops duplicates, classifies and drafts with Groq, saves the record to Airtable, and alerts Slack when a human should step in.",
    usefulFor: "Teams that spend the day reading and routing the same kinds of messages.",
    highlights: [
      "New mail is normalised, then checked for a duplicate before any AI step",
      "The model assigns a category and drafts a reply for review",
      "Low confidence, refunds, and failures are flagged for a person",
      "The message, category, draft, and status are saved",
    ],
    stack: ["n8n", "Gmail", "Groq", "Airtable", "Slack"],
    video: "https://www.loom.com/share/48c81df3de44470dba9564c7f78d0a67",
    walkthrough: true,
  },
  {
    slug: "card-pooling",
    tone: "ink",
    title: "Credit card pooling and transaction automation",
    kind: "Automation",
    context: "Automation walkthrough",
    summary: "A recorded walkthrough of credit card pooling and automated transaction handling.",
    job: "Card pooling and the transactions that follow, handled by software instead of a manual routine.",
    result: "The walkthrough shows the system running. The video is the public record of the work.",
    usefulFor: "Operators who need card activity and transactions handled by software rather than repeated by hand.",
    highlights: [],
    stack: [],
    video: "https://www.loom.com/share/02907b148d56458699e116ef4521c324",
    walkthrough: true,
  },
  {
    slug: "fuel-route",
    tone: "pine",
    title: "FuelRoute",
    kind: "Working demo",
    context: "Django assessment · Public repository",
    summary: "Plans a US road trip and picks lower-cost fuel stops that still fit the vehicle's range.",
    job: "The cheapest pump on the map is not a deal if the detour costs more fuel than it saves.",
    result: "A Django API that returns the route, the distance, the duration, and recommended stops from a dataset of more than 8,000 fuel prices.",
    usefulFor: "Logistics and travel products that need routing and cost planning.",
    highlights: [
      "Returns the route, distance, duration, and recommended stops",
      "Dijkstra search weighs fuel price against the vehicle's range",
      "Works from a dataset of more than 8,000 fuel price rows",
    ],
    stack: ["Django", "Django REST Framework", "PostgreSQL", "OSRM", "Photon"],
    video: "https://www.loom.com/share/30f1dda8f4194566aaf4b87957f66272",
    repo: "https://github.com/kydoequitytransport/fuelroute-assessment",
    walkthrough: true,
  },
  {
    slug: "ppa-tetris",
    image: "/work/splitwell.png",
    title: "PPA Tetris",
    kind: "Working demo",
    context: "Real-time demo · Public repository",
    summary: "A live two-player Tetris match, the Splitwell board, joined from a single link. The server decides which moves are legal.",
    job: "A shared live screen falls apart if each device is allowed to invent its own version of the game.",
    result: "Both players compete in real time. A dropped player can reconnect within 10 seconds, and the rules are covered by automated tests.",
    usefulFor: "Products that need live, shared screens: games, collaboration, or dashboards.",
    highlights: [
      "The server decides game state, so players cannot fake moves",
      "Reconnects a dropped player within 10 seconds",
      "Automated tests for game rules and room handling",
    ],
    stack: ["TypeScript", "React", "Node.js", "WebSockets", "Vitest"],
    video: "https://www.loom.com/share/a04f90d9efca4d7ebf287937691f370d",
    repo: "https://github.com/kydoequitytransport/prime-path-advisory",
    walkthrough: true,
  },
  {
    slug: "fitrewards",
    image: "/work/Fitrewards.svg",
    tone: "brass",
    title: "FitRewards",
    kind: "In production",
    context: "ETG · 2024 – present · Live in New Zealand and Australia",
    summary: "A fitness rewards platform where workouts and steps become tokens members redeem with retail partners.",
    job: "A rewards product only works if the activity is real and the tokens can be spent with brands people already know.",
    result: "Live in New Zealand and Australia. Members redeem tokens with 30+ partners, including Reebok, HelloFresh, New Balance, and Coffee Club. A .NET MAUI app syncs Apple Health and Google Fit, with personalised recommendations through the OpenAI API.",
    usefulFor: "Membership and rewards products that have to connect real-world activity to something people can redeem.",
    highlights: [
      "Tokens earned from workouts and steps, redeemable with 30+ partners",
      "Personalised recommendations through the OpenAI API",
      ".NET MAUI app syncing Apple Health and Google Fit",
      "Next.js dashboards on PostgreSQL",
    ],
    stack: [".NET MAUI", "Next.js", "PostgreSQL", "OpenAI API", "Apple Health", "Google Fit", "GCP", "Docker"],
    live: "https://fitrewards.io",
    named: true,
  },
  {
    slug: "virbac",
    tone: "pine",
    image: "/work/virbac.svg",
    title: "Virbac Japan",
    kind: "In production",
    context: "TVO · 2020 – 2022 · In production in Japan",
    summary: "The Virbac Japan veterinary shop, extended for catalogue, subscription orders, and clinic integrations.",
    job: "The store already existed. It needed subscriptions, a catalogue interface, and vet-clinic integrations without putting the shop at risk.",
    result: "Node.js APIs and React interfaces on the WooCommerce store. Redis caching and Nginx on DigitalOcean kept production fast and stable.",
    usefulFor: "An online shop that needs subscriptions, a clearer catalogue, or a partner integration without a full rebuild.",
    highlights: [
      "Catalogue, subscription orders, and vet-clinic integrations",
      "Node.js APIs and React interfaces on the existing WooCommerce store",
      "Redis caching and Nginx on DigitalOcean for the production shop",
    ],
    stack: ["WordPress", "WooCommerce", "Node.js", "React", "MySQL", "Redis", "Nginx", "DigitalOcean"],
    live: "https://virbac-services.jp",
    named: true,
  },
];

export const walkthroughProjects = projects.filter((project) => project.walkthrough);
export const namedProjects = projects.filter((project) => project.named);
