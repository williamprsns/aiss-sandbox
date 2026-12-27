"use client";

import Row from "@/components/Row";
import { useState, type ReactNode } from "react";
import { STAGES, WORKSHOP, letter, type Making } from "@/app/sandboxes";
import { Dia } from "@/components/Tiles";
import { useSeen } from "@/lib/useTween";

// Each drawing runs from y=20 to y=200, so filling it from the bottom up reads as being built.
const ART: Record<string, { alt: string; art: ReactNode }> = {
  seo: {
    alt: "A signpost. One arm says page 1, the other says page 2, nobody home.",
    art: (
      <>
        <path d="M70 200 Q150 172 230 200Z" fill="#1f6b4f" />
        <rect x="142" y="24" width="16" height="172" rx="4" fill="url(#p-wood)" />
        <path d="M142 24 L150 10 L158 24Z" fill="#5fbf95" />
        <path d="M108 40 H230 L252 62 L230 84 H108Z" fill="#fffaf0" />
        <text className="hand" x="124" y="69">page 1</text>
        <path d="M194 98 H72 L50 120 L72 142 H194Z" fill="url(#p-cream)" />
        <text className="hand small" x="74" y="116">page 2</text>
        <text className="hand small" x="74" y="133">(nobody home)</text>
      </>
    ),
  },
  ops: {
    alt: "A loaded van with a tent on its roof. Written in the dust on its side: running early.",
    art: (
      <>
        <rect x="52" y="44" width="150" height="18" rx="9" fill="url(#p-cream)" />
        <path d="M78 44 v18 M126 44 v18 M174 44 v18" stroke="#5fbf95" strokeWidth="4" />
        <path d="M64 62 v12 M190 62 v12" stroke="#a9b4c2" strokeWidth="5" />
        <path d="M34 82 q0 -10 10 -10 H206 q8 0 13 7 L248 116 q18 4 18 18 V176 H34Z" fill="url(#p-navy)" />
        <path d="M206 84 L232 118 H200 V84Z" fill="#cfe0ee" />
        <path d="M34 150 H266" stroke="#5fbf95" strokeWidth="5" />
        <text className="hand" x="62" y="122" style={{ fill: "#f4efe6" }}>running early</text>
        <rect x="252" y="138" width="14" height="10" rx="3" fill="#ffe2a0" />
        {[84, 216].map((x) => (
          <g key={x}>
            <circle cx={x} cy="178" r="21" fill="#0a1422" />
            <circle cx={x} cy="178" r="9" fill="#e9e2d5" />
          </g>
        ))}
      </>
    ),
  },
  rank: {
    alt: "A winners' podium with a letter on each step. First says pays early, second says thank you, third says ring them.",
    art: (
      <>
        <path d="M104 92 H196 V200 H104Z" fill="url(#p-cream)" />
        <path d="M20 128 H104 V200 H20Z" fill="url(#p-navy)" />
        <path d="M196 148 H280 V200 H196Z" fill="url(#p-wood)" />
        <text className="hand" x="150" y="132" textAnchor="middle">pays early</text>
        <text className="hand" x="62" y="160" textAnchor="middle" style={{ fill: "#f4efe6" }}>says thanks</text>
        <text className="hand" x="238" y="180" textAnchor="middle">ring them</text>
        {[[122, 50], [34, 88], [210, 108]].map(([x, y], i) => (
          <g key={x}>
            <rect x={x} y={y} width="56" height="38" rx="3" fill="#fffaf0" />
            <path d={`M${x + 2} ${y + 3} l26 19 l26 -19`} fill="none" stroke="#c9c0b0" strokeWidth="2" />
            {i === 0 && <path d="M150 20 l9 11 -9 11 -9 -11z" fill="#5fbf95" />}
          </g>
        ))}
      </>
    ),
  },
  portal: {
    alt: "A front door with a green diamond knocker. The doormat says: oh good, it's you.",
    art: (
      <>
        <rect x="88" y="16" width="124" height="166" rx="6" fill="url(#p-cream)" />
        <rect x="100" y="28" width="100" height="154" rx="3" fill="url(#p-navy)" />
        <rect x="112" y="40" width="34" height="42" rx="2" fill="#ffe2a0" />
        <rect x="154" y="40" width="34" height="42" rx="2" fill="#ffe2a0" />
        <rect x="112" y="124" width="76" height="44" rx="2" fill="none" stroke="#0f1d30" strokeWidth="4" />
        <rect x="126" y="106" width="48" height="8" rx="4" fill="#e9e2d5" />
        <Dia x={150} y={94} s={0.8} />
        <circle cx="190" cy="118" r="5" fill="#e9e2d5" />
        <path d="M66 182 H234 L252 204 H48Z" fill="#b48c5c" />
        <text className="hand" x="150" y="199" textAnchor="middle">oh good, it&rsquo;s you</text>
      </>
    ),
  },
  ads: {
    alt: "A billboard with three lamps. It says: half of these work. We know which half.",
    art: (
      <>
        <path d="M96 120 V200 M204 120 V200" stroke="#6a5438" strokeWidth="11" />
        <path d="M96 150 L204 190 M204 150 L96 190" stroke="#6a5438" strokeWidth="5" />
        <rect x="30" y="32" width="240" height="106" rx="5" fill="url(#p-wood)" />
        <rect x="40" y="42" width="220" height="86" rx="2" fill="#fffaf0" />
        <text className="hand" x="150" y="78" textAnchor="middle">half of these work.</text>
        <text className="hand" x="150" y="104" textAnchor="middle">we know which half</text>
        {[80, 150, 220].map((x) => (
          <g key={x}>
            <path d={`M${x} 34 V20 q0 -8 10 -8`} fill="none" stroke="#a9b4c2" strokeWidth="4" />
            <path d={`M${x + 6} 6 h16 l6 14 h-28z`} fill="#5fbf95" />
          </g>
        ))}
      </>
    ),
  },
  practice: {
    alt: "A control panel with one large dial: vet, garage, florist, or yours.",
    art: (
      <>
        <path d="M44 190 L58 40 q1 -10 11 -10 H231 q10 0 11 10 L256 190 q1 10 -9 10 H53 q-10 0 -9 -10Z" fill="url(#p-navy)" />
        <circle cx="150" cy="112" r="40" fill="url(#p-cream)" />
        <path d="M150 112 L178 84" stroke="#1f6b4f" strokeWidth="9" strokeLinecap="round" />
        {[["vet", 88, 72], ["garage", 84, 160], ["florist", 214, 160], ["yours?", 212, 72]].map(([t, x, y]) => (
          <g key={t as string}>
            <rect x={(x as number) - 29} y={(y as number) - 17} width="58" height="24" rx="2" fill="#fffaf0" />
            <text className="hand" x={x} y={y} textAnchor="middle">{t}</text>
          </g>
        ))}
        {[116, 139, 162, 185].map((x) => <circle key={x} cx={x} cy="184" r="6" fill="#5fbf95" />)}
      </>
    ),
  },
};

/** A tape measure pulled out as far as the work has got. */
function Tape({ stage }: { stage: number }) {
  return (
    <div className="sb-tape" role="img" aria-label={stage ? `Stage ${stage} of ${STAGES.length}: ${STAGES[stage - 1]}` : "Not started: waiting for your idea"}>
      <div className="sb-tape-run" aria-hidden="true">
        <span className="sb-tape-blade" />
      </div>
      <ol aria-hidden="true">
        {STAGES.map((s, i) => (
          <li key={s} className={i + 1 === stage ? "now" : i < stage ? "past" : ""}>
            <i className="dia" />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Item({ m }: { m: Making }) {
  const [ref, seen] = useSeen<HTMLLIElement>(0.4);
  const a = ART[m.key];
  return (
    <li ref={ref} className={`sb-make${seen ? " seen" : ""}`} style={{ ["--p" as string]: `${(m.stage / STAGES.length) * 100}%` }}>
      <div className="sb-plan" role="img" aria-label={a.alt}>
        <svg className="chalk" viewBox="0 0 300 210" aria-hidden="true">{a.art}</svg>
        <svg className="solid" viewBox="0 0 300 210" aria-hidden="true">{a.art}</svg>
        <span className="sb-level" aria-hidden="true">
          <i className="dia" />
        </span>
      </div>
      <Tape stage={m.stage} />
      <h3>{m.name}</h3>
      <p>{m.line}</p>
      <p className="sb-next">{m.next}</p>
      <a href={letter(m.ask)}>
        {m.cta} <i className="dia" />
      </a>
    </li>
  );
}

/** The last plan on the bench is blank. Whatever they write on it starts their letter. */
function Yours() {
  const [idea, setIdea] = useState("");
  const words = idea.trim();
  return (
    <li className="sb-make sb-blank" style={{ ["--p" as string]: "0%" }}>
      <label className="sb-plan">
        <span className="sr-only">Draw up your own idea</span>
        <textarea value={idea} onChange={(e) => setIdea(e.target.value)} maxLength={180} placeholder="something that finds the invoice I know I sent" />
        <svg className="sb-pencil" viewBox="0 0 120 24" aria-hidden="true">
          <path d="M0 12 L20 3 V21Z" fill="#ece4d6" />
          <path d="M0 12 L7 9 V15Z" fill="#1b2f4a" />
          <path d="M20 3 H98 V21 H20Z" fill="#5fbf95" />
          <path d="M20 9 H98 M20 15 H98" stroke="#3d9672" strokeWidth="1.5" />
          <path d="M98 3 H104 V21 H98Z" fill="#a9b4c2" />
          <path d="M104 3 H112 q8 0 8 9 t-8 9 H104Z" fill="#e9b8a6" />
        </svg>
      </label>
      <div className="sb-blank-words">
      <Tape stage={words ? 1 : 0} />
      <h3>Yours</h3>
      <p>This sheet is blank. Write what you wish existed and we&rsquo;ll tell you by morning whether we can build it.</p>
      <a href={letter(words ? `build this: ${words}` : undefined)} className="button">
        Put it on the bench
      </a>
      </div>
    </li>
  );
}

export default function Bench() {
  return (
    <Row className="sb-bench" label="What's on the bench">
      {WORKSHOP.map((m) => (
        <Item key={m.key} m={m} />
      ))}
      <Yours />
    </Row>
  );
}
