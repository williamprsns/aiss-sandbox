"use client";

import { useEffect, useRef, useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SEED = [42, 51, 38, 63, 70, 88, 55];
const FEED = [
  "Order 3318 paid, delivery booked for Thursday",
  "Quote for Ashby Freight accepted",
  "6m poles reordered when stock fell under 20",
  "Five-star review in from a customer",
  "Invoice 2047 paid in full",
  "Next week's crew rota sent to the team",
  "Website enquiry answered in 40 seconds",
];

type Ev = { id: number; text: string; at: string };

export default function OpsDesk({ onDone }: { onDone?: () => void } = {}) {
  const [orders, setOrders] = useState(SEED);
  const [revenue, setRevenue] = useState(18240);
  const [feed, setFeed] = useState<Ev[]>([]);
  const [auto, setAuto] = useState(0);

  useEffect(() => {
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setOrders((o) => o.map((v, k) => (k === 4 ? v + 1 : v)));
      setRevenue((r) => r + 120 + Math.round(Math.random() * 380));
      setAuto((a) => a + 1);
      const at = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      setFeed((f) => [{ id: n, text: FEED[n % FEED.length], at }, ...f].slice(0, 6));
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  // In a pop-up the job starts itself, and says when it has finished.
  const told = useRef(false);
  useEffect(() => {
    if (!onDone || told.current) return;
    told.current = true;
    const t = window.setTimeout(() => window.setTimeout(onDone, 1600), 700);
    return () => { window.clearTimeout(t); told.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const max = Math.max(...orders);

  return (
    <div className="ops">
      <div className="ops-kpis">
        <div>
          <p className="ops-label">Revenue this week</p>
          <p className="ops-big">£{revenue.toLocaleString("en-GB")}</p>
        </div>
        <div>
          <p className="ops-label">Orders this week</p>
          <p className="ops-big">{orders.reduce((a, b) => a + b, 0)}</p>
        </div>
        <div>
          <p className="ops-label">Jobs handled automatically</p>
          <p className="ops-big ops-green">{124 + auto}</p>
        </div>
      </div>
      <div className="ops-grid">
        <figure className="ops-chart" aria-label="Orders per day this week">
          {orders.map((v, k) => (
            <div key={DAYS[k]} className={`ops-bar${k === 4 ? " today" : ""}`}>
              <span className="ops-v">{v}</span>
              <span className="ops-col">
                <span className="ops-fill" style={{ height: `${(v / max) * 100}%` }} />
              </span>
              <span className="ops-d">{DAYS[k]}</span>
            </div>
          ))}
        </figure>
        <ol className="ops-feed" aria-live="polite">
          {feed.map((e) => (
            <li key={e.id}>
              <i className="dia" />
              <span>{e.text}</span>
              <time>{e.at}</time>
            </li>
          ))}
          {feed.length === 0 && <li className="ops-wait">Listening for the first event</li>}
        </ol>
      </div>
    </div>
  );
}
