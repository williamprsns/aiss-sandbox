export type Sandbox = { slug: string; name: string; line: string; tone: string; ready: boolean };

export const SANDBOXES: Sandbox[] = [
  { slug: "vault", name: "Vault", line: "Every password and key your team uses, with who can see what.", tone: "vault", ready: true },
  { slug: "ops", name: "Ops desk", line: "Orders, stock and crews on one live board.", tone: "mint", ready: true },
  { slug: "invoices", name: "Invoice chaser", line: "Overdue invoices chased politely, then firmly, by itself.", tone: "paper", ready: true },
  { slug: "inbox", name: "Inbox to actions", line: "A full inbox, replied to, filed and turned into tasks.", tone: "night", ready: true },
  { slug: "practice", name: "Practice board", line: "One dashboard for a whole industry, reskinned for yours.", tone: "steel", ready: false },
];
