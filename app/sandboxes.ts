/** Where AISS Team runs. Its demo gives each visitor a private copy of made-up data. */
export const TEAM = "https://team.aiss.studio";
export const SITE = "https://aiss.studio/";
export const PRIVACY = "https://privacy.aiss.studio/";
export const teamDemo = (page: string) => `${TEAM}/demo?to=${encodeURIComponent(page)}`;

/** Opens the letter on the main site. Pass words to start it: it already reads "I'd like you to". */
export const letter = (words?: string) => `${SITE}contact/${words ? `#ask=${encodeURIComponent(words)}` : ""}`;

/** The private preview is one page, so links between pages become #names there. */
export const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
export const here = (slug: string) => (PREVIEW ? `#${slug || "home"}` : slug ? `/${slug}/` : "/");
export const pic = (name: string) => `${PREVIEW ? "" : "/"}${name}.webp`;

/** Small, single-purpose demos that run right here. The counts come from each demo's own data. */
export const QUICK = [
  { slug: "inbox", name: "Inbox to actions", ask: "Sort my inbox. All of it.", done: "9 emails answered, filed, or turned into jobs" },
  { slug: "invoices", name: "Invoice chaser", ask: "Chase everyone more than 30 days late. Politely, at first.", done: "5 reminders written and sent" },
  { slug: "ops", name: "Ops desk", ask: "Show me the whole week without asking anyone.", done: "Orders, stock, and crews on one live board" },
  { slug: "vault", name: "Password vault", ask: "Sam's leaving. Change every password he could see.", done: "4 passwords changed before his leaving cake" },
];

/** How far along each thing in the workshop really is. Move `stage` when it moves, never before. */
export const STAGES = ["Idea", "Drawn", "Making", "In use", "Sandbox"] as const;
export type Making = { key: string; name: string; line: string; stage: 1 | 2 | 3 | 4 | 5; next: string; cta: string; ask: string };
export const WORKSHOP: Making[] = [
  {
    key: "seo",
    name: "Search checker",
    line: "Reads every page of a website overnight and leaves a list of what to fix first.",
    stage: 4,
    next: "We use it ourselves. It needs made-up websites before you can.",
    cta: "Be first to try it",
    ask: "let me try the search checker as soon as it's ready.",
  },
  {
    key: "ops",
    name: "Operations app",
    line: "Jobs, crews, kit, and quotes in one app. An events company runs on the first one.",
    stage: 4,
    next: "It's busy at work, so no peeking yet.",
    cta: "Be first to try it",
    ask: "let me be first to try the operations app. We run ",
  },
  {
    key: "rank",
    name: "Client ranking",
    line: "Reads your emails with every client and ranks them by itself, so you know who needs a call.",
    stage: 4,
    next: "In daily use. Next, a demo with made-up clients.",
    cta: "Be first to try it",
    ask: "let me be first to try the client ranking.",
  },
  {
    key: "portal",
    name: "Client portal",
    line: "One front door for your clients: their projects, files, and invoices, and nobody else's.",
    stage: 3,
    next: "The locks are fitted. The rooms come next.",
    cta: "Be first to try it",
    ask: "show me the client portal as soon as there's a demo.",
  },
  {
    key: "ads",
    name: "Google Ads manager",
    line: "Every campaign side by side, with what it cost and who actually rang.",
    stage: 3,
    next: "Being built now, on real campaigns.",
    cta: "Lend us your headache",
    ask: "tell me when the Google Ads manager is ready. What annoys me most about ads is ",
  },
  {
    key: "practice",
    name: "Practice board",
    line: "One dashboard for a whole trade, then bent to fit yours.",
    stage: 1,
    next: "We're choosing which trade goes first.",
    cta: "Vote for your trade",
    ask: "build the practice board for my trade first. We are ",
  },
];
