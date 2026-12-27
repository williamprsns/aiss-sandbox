"use client";

import { useState } from "react";
import { PREVIEW, QUICK, here } from "@/app/sandboxes";
import Popup from "@/components/Popup";
import Typed from "@/components/Typed";
import { useSeen } from "@/lib/useTween";

type Quick = (typeof QUICK)[number];

function Slip({ q, n, done, open }: { q: Quick; n: number; done: boolean; open: (q: Quick, at: { x: number; y: number }) => void }) {
  const [ref, seen] = useSeen<HTMLLIElement>(0.5);
  return (
    <li ref={ref} className={seen ? "seen" : ""}>
      <a
        href={here(q.slug)}
        aria-haspopup="dialog"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          open(q, { x: r.x + r.width / 2, y: r.y + r.height / 2 });
        }}
      >
        <span className="sb-slip-top">
          <span>{q.name}</span>
          <span>No. 00{n}</span>
        </span>
        <span className="sb-slip-ask">
          <Typed text={q.ask} run={seen ? 1 : 0} ms={18} />
        </span>
        <span className="sb-slip-done">
          <b>It&rsquo;s done</b>
          <span>{q.done}</span>
        </span>
        <span className="sb-slip-go">
          {done ? "Again" : "Start the clock"} <i className="dia" />
        </span>
      </a>
    </li>
  );
}

const pic = (name: string) => `${PREVIEW ? "" : "/"}hero/${name}.webp`;

/** Four request slips beside a launch pad. Each opens on the spot with ten seconds on the clock. Do all four and the pencil goes. */
export default function Slips() {
  const [now, setNow] = useState<{ q: Quick; at: { x: number; y: number } } | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const lift = done.length === QUICK.length && !now;
  return (
    <>
      <div className={`sb-pad${lift ? " lift" : ""}`} aria-hidden="true">
        <img src={pic("pad")} alt="" loading="lazy" />
        <span className="sb-rocket">
          <i />
          <img src={pic("pencil")} alt="" loading="lazy" />
        </span>
        <span className="sb-puff" />
      </div>
      <ul className="sb-slips">
        {QUICK.map((q, i) => (
          <Slip key={q.slug} q={q} n={i + 1} done={done.includes(q.slug)} open={(quick, at) => setNow({ q: quick, at })} />
        ))}
      </ul>
      <p className="sb-count" role="status">
        {done.length === 0 ? "Finish all four and we have lift-off." : lift ? "Lift-off. All four, and your tea's still hot." : `${done.length} down, ${QUICK.length - done.length} to go.`}
      </p>
      {now && (
        <Popup
          key={now.q.slug}
          q={now.q}
          from={now.at}
          onClose={() => setNow(null)}
          onDone={() => setDone((d) => (d.includes(now.q.slug) ? d : [...d, now.q.slug]))}
        />
      )}
    </>
  );
}
