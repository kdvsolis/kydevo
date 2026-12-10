export type Project = {
  slug: string;
  title: string;
  kind: "Client work" | "Automation" | "Demo build";
  summary: string;
  usefulFor: string;
  highlights: string[];
  stack: string[];
  videoId: string;
  /** Optional screenshot in /public/work, shown on the cards and video poster. */
  image?: string;
  /** Hide from the all-projects listing while keeping the detail page available. */
  listed?: boolean;
  live?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "breathefree",
    image: "/work/breathefree.svg",
    title: "BreatheFree",
    kind: "Client work",
    summary: "A quit-smoking companion that installs on a phone straight from the browser.",
    usefulFor: "Founders who want a consumer app without building two native apps first.",
    highlights: [
      "Onboarding built around the person's identity and goals",
      "Craving-ritual tracking and trigger mapping",
      "Guided breathing, milestones and community circles",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Supabase", "Vercel"],
    videoId: "9da0318c2832417fa23c83487b77104c",
    live: "https://habit.breathefree.shop",
    featured: true,
  },
  {
    slug: "ai-triage",
    image: "/work/support-inbox-triage.svg",
    title: "AI email triage pipeline",
    kind: "Automation",
    summary: "An n8n workflow that uses AI to process incoming email.",
    usefulFor: "Teams that spend hours reading and routing the same kinds of messages.",
    highlights: ["Email processing handled as an automated workflow", "AI step inside the n8n pipeline"],
    stack: ["n8n", "AI"],
    videoId: "48c81df3de44470dba9564c7f78d0a67",
    featured: true,
  },
  {
    slug: "splitwell",
    image: "/work/splitwell.png",
    title: "Splitwell multiplayer Tetris",
    kind: "Demo build",
    summary: "A live two-player Tetris-style game where both players compete in real time from a shared link.",
    usefulFor: "Products that need live, shared screens: games, collaboration or dashboards.",
    highlights: [
      "The server decides game state, so players cannot fake moves",
      "Reconnects a dropped player within 10 seconds",
      "Automated tests for game rules and room handling",
    ],
    stack: ["TypeScript", "React", "Node.js", "WebSockets", "Vitest"],
    videoId: "a04f90d9efca4d7ebf287937691f370d",
    repo: "https://github.com/kydoequitytransport/prime-path-advisory",
    featured: true,
  },
  {
    slug: "fuel-route",
    listed: false,
    title: "Fuel route optimizer API",
    kind: "Demo build",
    summary: "Plans a US road trip and picks low-cost fuel stops along the way.",
    usefulFor: "Logistics and travel products that need routing and cost planning.",
    highlights: [
      "Returns the route, distance, duration and recommended stops",
      "Dijkstra search weighs fuel price against the vehicle's range",
      "Works from a dataset of more than 8,000 fuel price rows",
    ],
    stack: ["Django", "Django REST Framework", "PostgreSQL", "OSRM", "Photon"],
    videoId: "30f1dda8f4194566aaf4b87957f66272",
    repo: "https://github.com/kydoequitytransport/fuelroute-assessment",
  },
];
