/** Where AISS Team runs. Its demo preview gives each visitor a private copy of made-up data. */
export const TEAM = "https://studio.williamparsons.me";
export const SITE = "https://aiss-site.replit.app";
export const teamDemo = (page: string) => `${TEAM}/demo?to=${encodeURIComponent(page)}`;

export type Tool = { slug: string; name: string; line: string; page: string; art: string };

/** AISS Team, the operations platform we run on ourselves, opened on one section at a time. */
export const TEAM_TOOLS: Tool[] = [
  { slug: "emails", name: "Every inbox, one place", line: "Gmail and Outlook side by side, emails filed to the right client, to-dos and events suggested from them.", page: "/emails", art: "mail" },
  { slug: "todos", name: "Calendar and to-dos", line: "Every calendar on one timeline, with the to-dos beside it and reminders by priority.", page: "/todos", art: "cal" },
  { slug: "clients", name: "Clients and CRM", line: "Each client's projects, contacts, savings and costs on one page.", page: "/clients", art: "crm" },
  { slug: "pipeline", name: "Sales pipeline", line: "Every deal from first call to retainer, with who brought it in.", page: "/pipeline", art: "pipe" },
  { slug: "finances", name: "Finances", line: "Invoices, what's paid and what's owed, ready to sync with Xero.", page: "/finances", art: "fin" },
  { slug: "budgets", name: "Budgets and forecasts", line: "A spreadsheet that knows your months, for planning how far the money goes.", page: "/budgets", art: "budget" },
  { slug: "documents", name: "Documents", line: "Contracts and proposals edited together, signed, and exported as PDFs.", page: "/documents", art: "doc" },
  { slug: "vault", name: "Logins vault", line: "Every password shared only with the people who need it. Others ask, you approve.", page: "/vault", art: "vault" },
  { slug: "stack", name: "Stack and AI suggestions", line: "Every tool you pay for, checked for outages, with cheaper or better swaps suggested weekly.", page: "/stack", art: "stack" },
  { slug: "meetings", name: "Meeting notes", line: "Calls written up with the small talk left out, and sent to everyone who was there.", page: "/meetings", art: "notes" },
  { slug: "news", name: "AI news, filtered", line: "What changed in AI this week, and what it means for you.", page: "/news", art: "news" },
];

export type Quick = { slug: string; name: string; line: string };

/** Small, single-purpose demos that run right here. */
export const QUICK: Quick[] = [
  { slug: "inbox", name: "Inbox to actions", line: "A full inbox, replied to, filed and turned into tasks." },
  { slug: "invoices", name: "Invoice chaser", line: "Overdue invoices chased politely, then firmly, by itself." },
  { slug: "ops", name: "Ops desk", line: "Orders, stock and crews on one live board." },
  { slug: "vault", name: "Vault, on its own", line: "The password manager, without the rest of AISS Team." },
];

/** Built or being built, and coming to the sandbox with made-up data. */
export const WORKSHOP: { name: string; line: string }[] = [
  { name: "MyDay", line: "The operations app we built for an events company: crews, kit, jobs and a 3D tent designer." },
  { name: "SEO command centre", line: "Every client's rankings and clicks in one place, with what to fix first." },
  { name: "Google Ads manager", line: "Several accounts' campaigns side by side, with spend and results." },
  { name: "Practice board", line: "One dashboard for a whole industry, reskinned for yours." },
];
