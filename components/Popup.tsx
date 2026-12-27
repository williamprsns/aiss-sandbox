"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { QUICK, here, letter } from "@/app/sandboxes";
import InboxSorter from "@/components/InboxSorter";
import InvoiceChaser from "@/components/InvoiceChaser";
import OpsDesk from "@/components/OpsDesk";
import Vault from "@/components/Vault";

type Quick = (typeof QUICK)[number];
const DEMO: Record<string, { tone: string; make: (done: () => void) => ReactNode }> = {
  inbox: { tone: "night", make: (done) => <InboxSorter onDone={done} /> },
  invoices: { tone: "paper", make: (done) => <InvoiceChaser onDone={done} /> },
  ops: { tone: "mint", make: (done) => <OpsDesk onDone={done} /> },
  vault: { tone: "vault", make: (done) => <Vault onDone={done} /> },
};

/** Ten seconds on the clock, the job starts itself, and the clock stops when it is really finished. */
export default function Popup({ q, from, onClose, onDone }: { q: Quick; from: { x: number; y: number }; onClose: () => void; onDone: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const [left, setLeft] = useState(10);
  const [stopped, setStopped] = useState(false);
  const start = useRef(0);

  useEffect(() => {
    const d = box.current;
    if (d && !d.open) d.showModal();
    start.current = performance.now();
  }, []);

  useEffect(() => {
    if (stopped) return;
    const t = window.setInterval(() => setLeft(Math.max(0, 10 - (performance.now() - start.current) / 1000)), 50);
    return () => window.clearInterval(t);
  }, [stopped]);

  const finish = () => {
    setLeft(Math.max(0, 10 - (performance.now() - start.current) / 1000));
    setStopped(true);
    onDone();
  };

  return (
    <dialog
      ref={box}
      className="sb-pop"
      aria-label={q.name}
      style={{ transformOrigin: `${from.x}px ${from.y}px` }}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && box.current?.close()}
    >
      <div className="sb-pop-in">
        <header>
          <div>
            <p className="sb-pop-ask">{q.ask}</p>
            <p className="sb-pop-said" aria-live="polite">{stopped ? `Done, with ${left.toFixed(1)} seconds to spare. Now press things yourself.` : "On it."}</p>
          </div>
          <p className={`sb-clock${stopped ? " stopped" : ""}`} aria-hidden="true">
            {left.toFixed(1).padStart(4, "0")}
          </p>
          <button type="button" className="sb-pop-x" aria-label="Close" onClick={() => box.current?.close()}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </header>
        <div className={`sb-pop-demo sbx-${DEMO[q.slug].tone}`}>{DEMO[q.slug].make(finish)}</div>
        <footer>
          <a href={letter(`set up something like the ${q.name.toLowerCase()} for us.`)} className="button">Ask for a real one</a>
          <a href={here(q.slug)}>Open it full size</a>
        </footer>
      </div>
    </dialog>
  );
}
