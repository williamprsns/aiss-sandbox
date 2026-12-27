"use client";

import { useEffect, useRef, useState } from "react";

type Inv = { no: string; client: string; amount: number; days: number; status: "open" | "drafted" | "sent" | "paid" };

const START: Inv[] = [
  { no: "INV-2041", client: "Harbour Joinery", amount: 4200, days: 47, status: "open" },
  { no: "INV-2044", client: "Kestrel Events", amount: 1150, days: 12, status: "open" },
  { no: "INV-2047", client: "Morrow & Lyle", amount: 8800, days: 63, status: "open" },
  { no: "INV-2052", client: "Pell Studio", amount: 650, days: 34, status: "open" },
  { no: "INV-2055", client: "Northgate Dental", amount: 2390, days: 5, status: "open" },
  { no: "INV-2058", client: "Ashby Freight", amount: 5600, days: 91, status: "open" },
  { no: "INV-2061", client: "Calder Bakery", amount: 410, days: 31, status: "open" },
  { no: "INV-2063", client: "Tilly & Co", amount: 1980, days: 18, status: "open" },
];

const gbp = (n: number) => "£" + n.toLocaleString("en-GB");

export default function InvoiceChaser({ onDone }: { onDone?: () => void } = {}) {
  const [rows, setRows] = useState(START);
  const [running, setRunning] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const overdue = rows.filter((r) => r.days > 30);
  const allDone = overdue.every((r) => r.status !== "open");
  const chased = rows.filter((r) => r.status !== "open").reduce((s, r) => s + r.amount, 0);

  function run() {
    setRunning(true);
    const targets = rows.filter((r) => r.days > 30 && r.status === "open").map((r) => r.no);
    targets.forEach((no, k) => {
      window.setTimeout(() => setRows((rs) => rs.map((r) => (r.no === no ? { ...r, status: "drafted" } : r))), 400 + k * 450);
      window.setTimeout(() => setRows((rs) => rs.map((r) => (r.no === no ? { ...r, status: "sent" } : r))), 1000 + k * 450);
    });
    window.setTimeout(() => {
      setRows((rs) => rs.map((r) => (r.no === "INV-2052" ? { ...r, status: "paid" } : r)));
      setRunning(false);
    }, 1600 + targets.length * 450);
  }

  // In a pop-up the job starts itself, and says when it has finished.
  const told = useRef(false);
  useEffect(() => {
    if (!onDone || told.current) return;
    told.current = true;
    const t = window.setTimeout(() => { run(); window.setTimeout(onDone, 1600 + overdue.length * 450); }, 700);
    return () => { window.clearTimeout(t); told.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const draft = rows.find((r) => r.no === open);

  return (
    <div className="inv">
      <div className="inv-head">
        <div>
          <p className="inv-big">{gbp(overdue.reduce((s, r) => s + r.amount, 0))}</p>
          <p className="inv-sub">overdue by more than 30 days</p>
        </div>
        <div>
          <p className="inv-big inv-green">{gbp(chased)}</p>
          <p className="inv-sub">chased, and nobody wrote an email</p>
        </div>
        <button className="button" onClick={run} disabled={running || allDone}>
          {running ? "Chasing" : allDone ? "All chased" : "Run the chaser"}
        </button>
      </div>

      <div className="scroll">
        <table className="inv-table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Client</th>
              <th className="num">Amount</th>
              <th className="num">Days</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.no} className={`st-${r.status}`}>
                <td>
                  {r.status === "open" ? (
                    r.no
                  ) : (
                    <button className="link" onClick={() => setOpen(r.no)}>
                      {r.no}
                    </button>
                  )}
                </td>
                <td>{r.client}</td>
                <td className="num">{gbp(r.amount)}</td>
                <td className={`num${r.days > 30 ? " late" : ""}`}>{r.days}</td>
                <td>
                  <span className="pill">
                    {r.status === "open"
                      ? r.days > 30
                        ? "Overdue"
                        : "Not due"
                      : r.status === "drafted"
                        ? "Drafting"
                        : r.status === "sent"
                          ? "Reminder sent"
                          : "Paid"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {draft && (
        <div className="inv-draft" role="dialog" aria-label={`Reminder for ${draft.client}`}>
          <p className="inv-draft-to">To: accounts@{draft.client.toLowerCase().replace(/[^a-z]+/g, "")}.example</p>
          <p>
            {draft.days > 60
              ? `Hello, ${draft.no} for ${gbp(draft.amount)} is now ${draft.days} days overdue. Could you let us know today when it will be paid? If something is holding it up, reply and we'll sort it out.`
              : `Hello, a gentle nudge on ${draft.no} for ${gbp(draft.amount)}, which fell due ${draft.days - 30} days ago. The payment details are on the invoice. Thank you!`}
          </p>
          <button className="ghost" onClick={() => setOpen(null)}>
            Close
          </button>
        </div>
      )}
      <p className="sbx-hint">Run it, then tap a chased invoice number to read the reminder it wrote.</p>
    </div>
  );
}
