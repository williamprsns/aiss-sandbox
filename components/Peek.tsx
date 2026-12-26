"use client";

import { useState } from "react";
import { pic, teamDemo } from "@/app/sandboxes";

const PAGES = [
  { img: "team-emails", name: "Emails", page: "/emails" },
  { img: "team-pipeline", name: "Pipeline", page: "/pipeline" },
  { img: "team-finances", name: "Finances", page: "/finances" },
  { img: "team-vault", name: "Vault", page: "/vault" },
];

/** The real AISS Team, beside the headline. The tabs change the picture; the picture opens that page. */
export default function Peek() {
  const [at, setAt] = useState(0);
  return (
    <div className="sb-peek">
      <div className="sb-peek-bar">
        {PAGES.map((p, i) => (
          <button key={p.img} type="button" aria-pressed={i === at} onClick={() => setAt(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}>
            {p.name}
          </button>
        ))}
      </div>
      <a href={teamDemo(PAGES[at].page)} aria-label={`Open the live demo at ${PAGES[at].name}`}>
        {PAGES.map((p, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.img} src={pic(p.img)} alt="" width={1600} height={930} className={i === at ? "on" : ""} />
        ))}
        <span className="sb-peek-go">
          Open it <i className="dia" />
        </span>
      </a>
    </div>
  );
}
