"use client";

import { useState } from "react";
import { QUICK, here } from "@/app/sandboxes";
import Typed from "@/components/Typed";
import { useSeen } from "@/lib/useTween";

function Slip({ q, n }: { q: (typeof QUICK)[number]; n: number }) {
  const [ref, seen] = useSeen<HTMLLIElement>(0.5);
  const [again, setAgain] = useState(0);
  return (
    <li ref={ref} className={seen ? "seen" : ""}>
      <a href={here(q.slug)} onPointerEnter={(e) => e.pointerType === "mouse" && setAgain((a) => a + 1)}>
        <span className="sb-slip-top">
          <span>{q.name}</span>
          <span>No. 00{n}</span>
        </span>
        <span className="sb-slip-ask">
          <Typed text={q.ask} run={(seen ? 1 : 0) + again} ms={18} />
        </span>
        <span className="sb-slip-done" key={again}>
          <b>It&rsquo;s done</b>
          <span>{q.done}</span>
        </span>
        <span className="sb-slip-go">
          Watch it happen <i className="dia" />
        </span>
      </a>
    </li>
  );
}

/** Each quick demo is a request slip, like the one on the main site: typed, then stamped. */
export default function Slips() {
  return (
    <ul className="sb-slips">
      {QUICK.map((q, i) => (
        <Slip key={q.slug} q={q} n={i + 1} />
      ))}
    </ul>
  );
}
