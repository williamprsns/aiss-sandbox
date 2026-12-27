"use client";

import { useEffect, useRef, useState } from "react";

type Mail = { id: number; from: string; subject: string; lane: "reply" | "do" | "file"; action: string };

const MAIL: Mail[] = [
  { id: 1, from: "Priya, Kestrel Events", subject: "Can we move Friday's install to 2pm?", lane: "reply", action: "Offered 2pm or 3pm Friday" },
  { id: 2, from: "Bank feed", subject: "14 new transactions", lane: "file", action: "Matched 13, flagged 1" },
  { id: 3, from: "Tom, Harbour Joinery", subject: "Quote for the barn job", lane: "do", action: "Quote built from the site notes" },
  { id: 4, from: "Website form", subject: "Do you deliver to Kinsale?", lane: "reply", action: "Answered: yes, 3 to 5 days" },
  { id: 5, from: "Social network", subject: "You appeared in 9 searches", lane: "file", action: "Archived" },
  { id: 6, from: "Sam, warehouse", subject: "Running low on 6m poles", lane: "do", action: "Purchase order drafted for approval" },
  { id: 7, from: "Accountant", subject: "VAT return figures", lane: "do", action: "Report attached, sent for sign-off" },
  { id: 8, from: "Supplier", subject: "Winter price list", lane: "file", action: "Prices copied to the price sheet" },
  { id: 9, from: "Ellie, Morrow & Lyle", subject: "Invoice query", lane: "reply", action: "Sent the signed delivery note" },
];

const LANES = [
  { key: "reply", name: "Replied" },
  { key: "do", name: "Done as tasks" },
  { key: "file", name: "Filed" },
] as const;

export default function InboxSorter({ onDone }: { onDone?: () => void } = {}) {
  const [sorted, setSorted] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);

  function sort() {
    setBusy(true);
    MAIL.forEach((m, k) => window.setTimeout(() => setSorted((s) => [...s, m.id]), 300 + k * 260));
    window.setTimeout(() => setBusy(false), 400 + MAIL.length * 260);
  }

  // In a pop-up the job starts itself, and says when it has finished.
  const told = useRef(false);
  useEffect(() => {
    if (!onDone || told.current) return;
    told.current = true;
    const t = window.setTimeout(() => { sort(); window.setTimeout(onDone, 400 + MAIL.length * 260); }, 700);
    return () => { window.clearTimeout(t); told.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inbox = MAIL.filter((m) => !sorted.includes(m.id));

  return (
    <div className="ibx">
      <div className="ibx-top">
        <p className="ibx-count">
          <span>{inbox.length}</span> unread
        </p>
        {inbox.length === 0 ? (
          <button className="ghost ghost-light" onClick={() => setSorted([])}>
            Refill the inbox
          </button>
        ) : (
          <button className="button button-green" onClick={sort} disabled={busy}>
            Sort it
          </button>
        )}
      </div>
      <div className="ibx-grid">
        <ul className="ibx-inbox">
          {inbox.map((m) => (
            <li key={m.id}>
              <b>{m.from}</b>
              <span>{m.subject}</span>
            </li>
          ))}
          {inbox.length === 0 && <li className="ibx-empty">Inbox zero, in {(MAIL.length * 0.26).toFixed(1)} seconds.</li>}
        </ul>
        {LANES.map((l) => (
          <section key={l.key} className="ibx-lane">
            <h3>{l.name}</h3>
            <ul>
              {MAIL.filter((m) => m.lane === l.key && sorted.includes(m.id)).map((m) => (
                <li key={m.id}>
                  <span className="ibx-subj">{m.subject}</span>
                  <span className="ibx-act">
                    <i className="dia" /> {m.action}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
