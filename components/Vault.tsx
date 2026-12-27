"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; name: string; kind: "Login" | "API key"; age: number; people: string[] };

const PEOPLE = ["Alex", "Priya", "Sam", "Jo"];

const START: Item[] = [
  { id: "xero", name: "Accounts", kind: "Login", age: 41, people: ["Alex", "Jo"] },
  { id: "gws", name: "Email admin", kind: "Login", age: 12, people: ["Alex"] },
  { id: "shop", name: "Online shop", kind: "Login", age: 133, people: ["Alex", "Priya", "Sam"] },
  { id: "pay", name: "Payments API", kind: "API key", age: 205, people: ["Alex", "Sam"] },
  { id: "ads", name: "Ads account", kind: "Login", age: 66, people: ["Priya", "Sam"] },
  { id: "crm", name: "CRM", kind: "Login", age: 9, people: ["Alex", "Priya", "Sam", "Jo"] },
];

const ROTATE_AFTER = 90;

function fakeSecret(seed: string, n: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let h = 0;
  for (const c of seed + n) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  let out = "";
  for (let i = 0; i < 20; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    out += chars[h % chars.length];
  }
  return out;
}

type Log = { id: number; text: string };

export default function Vault({ onDone }: { onDone?: () => void } = {}) {
  const [items, setItems] = useState(START);
  const [shown, setShown] = useState<string | null>(null);
  const [gen, setGen] = useState<Record<string, number>>({});
  const [log, setLog] = useState<Log[]>([]);
  const [left, setLeft] = useState<string[]>([]);

  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => setShown(null), 8000);
    return () => window.clearTimeout(t);
  }, [shown]);

  const add = (text: string) => setLog((l) => [{ id: Date.now() + Math.random(), text }, ...l].slice(0, 6));

  function reveal(it: Item) {
    setShown(it.id);
    add(`You viewed ${it.name}. Hidden again in 8 seconds.`);
  }
  function rotate(it: Item) {
    setGen((g) => ({ ...g, [it.id]: (g[it.id] ?? 0) + 1 }));
    setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, age: 0 } : x)));
    add(`${it.name} changed. Everyone with access has the new one.`);
  }
  function offboard(p: string) {
    const mine = items.filter((x) => x.people.includes(p));
    setLeft((l) => [...l, p]);
    mine.forEach((x, k) => {
      window.setTimeout(() => {
        setItems((xs) => xs.map((y) => (y.id === x.id ? { ...y, people: y.people.filter((q) => q !== p), age: 0 } : y)));
        setGen((g) => ({ ...g, [x.id]: (g[x.id] ?? 0) + 1 }));
      }, 250 + k * 260);
    });
    add(`${p} left: access removed and ${mine.length} passwords changed.`);
  }

  // In a pop-up the job starts itself, and says when it has finished.
  const told = useRef(false);
  useEffect(() => {
    if (!onDone || told.current) return;
    told.current = true;
    const t = window.setTimeout(() => { offboard("Sam"); window.setTimeout(onDone, 250 + items.filter((x) => x.people.includes("Sam")).length * 260); }, 700);
    return () => { window.clearTimeout(t); told.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const due = items.filter((x) => x.age > ROTATE_AFTER).length;

  return (
    <div className="vlt">
      <div className="vlt-top">
        <div>
          <p className="vlt-big">{items.length}</p>
          <p className="vlt-sub">logins and keys, in one place</p>
        </div>
        <div>
          <p className={`vlt-big${due ? " warn" : " ok"}`}>{due}</p>
          <p className="vlt-sub">due a change, older than {ROTATE_AFTER} days</p>
        </div>
        <div className="vlt-off">
          <p className="vlt-sub">Someone leaving?</p>
          <div className="vlt-people">
            {PEOPLE.map((p) => (
              <button key={p} className="chip" onClick={() => offboard(p)} disabled={left.includes(p)}>
                {left.includes(p) ? `${p} removed` : `Offboard ${p}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="vlt-list">
        {items.map((it) => (
          <li key={it.id} className={it.age > ROTATE_AFTER ? "old" : ""}>
            <div className="vlt-name">
              <i className="dia" />
              <b>{it.name}</b>
              <span className="vlt-kind">{it.kind}</span>
            </div>
            <code className="vlt-secret">{shown === it.id ? fakeSecret(it.id, gen[it.id] ?? 0) : "••••••••••••••"}</code>
            <div className="vlt-who" aria-label={`Access: ${it.people.join(", ") || "nobody"}`}>
              {it.people.map((p) => (
                <span key={p} className="who" title={p}>
                  {p[0]}
                </span>
              ))}
              {it.people.length === 0 && <span className="vlt-none">Nobody</span>}
            </div>
            <span className="vlt-age">{it.age === 0 ? "Changed now" : `${it.age} days old`}</span>
            <div className="vlt-actions">
              <button className="ghost" onClick={() => reveal(it)}>
                Show
              </button>
              <button className="ghost" onClick={() => rotate(it)}>
                Change
              </button>
            </div>
          </li>
        ))}
      </ul>

      <ol className="vlt-log" aria-live="polite">
        {log.map((l) => (
          <li key={l.id}>{l.text}</li>
        ))}
        {log.length === 0 && <li className="vlt-wait">Every view and change is written down here.</li>}
      </ol>
    </div>
  );
}
