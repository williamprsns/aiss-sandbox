"use client";

import Row from "@/components/Row";
import { useRef, useState, useEffect, type ReactNode } from "react";
import { teamDemo } from "@/app/sandboxes";
import { useSeen } from "@/lib/useTween";

/** Shared paint for every drawing on the page. */
export const Paint = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      <linearGradient id="p-cream" x1="0" x2="1">
        <stop offset="0" stopColor="#d6cdbd" />
        <stop offset=".25" stopColor="#f6f1e8" />
        <stop offset=".75" stopColor="#ece4d6" />
        <stop offset="1" stopColor="#b3a999" />
      </linearGradient>
      <linearGradient id="p-navy" x1="0" x2="1">
        <stop offset="0" stopColor="#1c3250" />
        <stop offset=".35" stopColor="#3b587d" />
        <stop offset="1" stopColor="#15263d" />
      </linearGradient>
      <linearGradient id="p-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c9a273" />
        <stop offset="1" stopColor="#8d6b45" />
      </linearGradient>
    </defs>
  </svg>
);
export const Dia = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className={c} d="M0 -10 L8 0 L0 10 L-8 0Z" fill="#5fbf95" />
  </g>
);
const at = (n: number) => ({ ["--d" as string]: `${n}ms` });
const Letter = ({ x, y, d, c = "" }: { x: number; y: number; d: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={`a-post ${c}`} style={at(d)}>
      <rect width="64" height="42" rx="3" fill="#fffaf0" />
      <path d="M2 3 L32 24 L62 3" fill="none" stroke="#c9c0b0" strokeWidth="2" />
      <path d="M32 18 l5 6 -5 6 -5 -6z" fill="#5fbf95" />
    </g>
  </g>
);

type Tile = { name: string; line: string; page: string; size: "big" | "wide" | "one"; box: string; alt: string; art: ReactNode };

/** One tile per part of AISS Team, each drawn as the thing it replaces. */
const TILES: Tile[] = [
  {
    name: "Every inbox, one place",
    line: "Gmail and Outlook side by side, with each email filed to the right client and the jobs pulled out of it.",
    page: "/emails",
    size: "big",
    box: "40 10 480 432",
    alt: "Letters flying into a wooden sorting rack. The fullest slot is labelled noise. A drawer below reads: snoozed till Monday.",
    art: (
      <>
        <ellipse cx="280" cy="430" rx="236" ry="9" fill="#050b14" opacity=".45" />
        <rect x="60" y="30" width="440" height="398" rx="8" fill="url(#p-wood)" />
        {[["sent", 76, 82], ["snoozed till Monday", 285, 150]].map(([t, x, w]) => (
          <g key={t}>
            <rect x={x} y="318" width="199" height="94" rx="4" fill="#b08a5c" stroke="#6a4f2f" strokeWidth="2.5" />
            <rect x={Number(x) + 99.5 - Number(w) / 2} y="332" width={w} height="26" rx="2" fill="#fffaf0" />
            <text className="hand" x={Number(x) + 99.5} y="351" textAnchor="middle">{t}</text>
            <Dia x={Number(x) + 99.5} y={385} s={1.2} />
          </g>
        ))}
        {[0, 1].map((r) =>
          [0, 1, 2].map((c) => (
            <g key={`${r}${c}`}>
              <rect x={76 + c * 139} y={46 + r * 132} width="130" height="98" rx="3" fill="#0d1a2c" />
              <rect x={76 + c * 139} y={46 + r * 132} width="130" height="14" rx="3" fill="#060d18" opacity=".6" />
            </g>
          )),
        )}
        <g transform="rotate(-7 130 110)"><Letter x={96} y={92} d={100} /></g>
        <g transform="rotate(5 150 110)"><Letter x={124} y={98} d={420} /></g>
        <g transform="rotate(4 280 110)"><Letter x={248} y={96} d={250} /></g>
        <g transform="rotate(-5 420 110)"><Letter x={384} y={92} d={560} /></g>
        <g transform="rotate(8 420 110)"><Letter x={404} y={98} d={760} /></g>
        <g transform="rotate(-4 140 240)"><Letter x={110} y={228} d={660} /></g>
        <g transform="rotate(6 280 240)"><Letter x={250} y={230} d={880} /></g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`rotate(${[-9, 7, -3, 11, -14, 4][i]} 420 240)`}>
            <Letter x={[366, 384, 404, 376, 398, 390][i]} y={[230, 226, 230, 206, 200, 186][i]} d={300 + i * 130} />
          </g>
        ))}
        {["clients", "bills", "to do", "waiting", "family", "noise"].map((t, i) => (
          <g key={t}>
            <rect x={98 + (i % 3) * 139} y={148 + Math.floor(i / 3) * 132} width="86" height="24" rx="2" fill="#fffaf0" />
            <text className="hand" x={141 + (i % 3) * 139} y={166 + Math.floor(i / 3) * 132} textAnchor="middle">{t}</text>
          </g>
        ))}
      </>
    ),
  },
  {
    name: "Calendar and to-dos",
    line: "Everyone's calendars on one timeline, with the jobs beside them.",
    page: "/todos",
    size: "wide",
    box: "0 0 560 190",
    alt: "A desk calendar beside a list being ticked off. The last job is lunch, marked as protected.",
    art: (
      <>
        <ellipse cx="280" cy="180" rx="230" ry="8" fill="#050b14" opacity=".45" />
        <path d="M84 176 L100 34 H220 L236 176Z" fill="url(#p-navy)" />
        <rect x="98" y="40" width="124" height="118" rx="3" fill="#ece4d6" />
        <text className="sign" x="160" y="126" fontSize="64">17</text>
        <g className="a-tear">
          <rect x="98" y="40" width="124" height="118" rx="3" fill="#fffaf0" />
          <rect x="98" y="40" width="124" height="24" rx="3" fill="#1f6b4f" />
          <text className="sign" x="160" y="134" fontSize="64">16</text>
        </g>
        {[118, 148, 178, 202].map((x) => <circle key={x} cx={x} cy="38" r="5" fill="none" stroke="#a9b4c2" strokeWidth="3" />)}
        <g transform="rotate(2 390 100)">
          <rect x="290" y="16" width="200" height="158" rx="3" fill="#fffaf0" />
          {["ring Priya back", "quote for the barn", "chase Harbour", "lunch (protected)"].map((t, i) => (
            <g key={t}>
              <rect x="306" y={34 + i * 34} width="16" height="16" rx="3" fill="none" stroke="#8b8d8c" strokeWidth="1.8" />
              <text className="hand" x="334" y={49 + i * 34}>{t}</text>
              {i < 3 && <path className="a-draw" pathLength="1" style={at(300 + i * 320)} d={`M308 ${42 + i * 34} l6 7 l13 -17`} fill="none" stroke="#1f6b4f" strokeWidth="3.5" strokeLinecap="round" />}
            </g>
          ))}
        </g>
      </>
    ),
  },
  {
    name: "Clients",
    line: "Projects, people, savings, and costs, a page each.",
    page: "/clients",
    size: "one",
    box: "0 0 270 190",
    alt: "A card index flipping to a client. The card notes that they owe nothing and like biscuits.",
    art: (
      <>
        <ellipse cx="135" cy="180" rx="104" ry="8" fill="#050b14" opacity=".45" />
        {[3, 2, 1].map((i) => <rect key={i} x={46 + i * 3} y={52 - i * 10} width={178 - i * 6} height="110" rx="4" fill="#d6cdbd" opacity={1 - i * 0.18} />)}
        <g className="a-flip">
          <path d="M46 62 q0 -4 4 -4 h48 l8 -14 h48 l8 14 h58 q4 0 4 4 v100 h-178z" fill="#fffaf0" />
          <text className="hand" x="60" y="82">Harbour Joinery</text>
          <path d="M60 89 H208" stroke="#5fbf95" strokeWidth="2" />
          <text className="hand" x="60" y="108">owes: nothing</text>
          <text className="hand" x="60" y="129">likes: biscuits</text>
        </g>
        <path d="M32 140 H238 L228 178 H42Z" fill="url(#p-navy)" />
        <Dia x={135} y={159} s={0.8} />
      </>
    ),
  },
  {
    name: "Finances",
    line: "What's paid and what's owed, ready for Xero.",
    page: "/finances",
    size: "one",
    box: "0 0 270 190",
    alt: "An invoice being stamped paid. A note says: we asked nicely.",
    art: (
      <>
        <ellipse cx="135" cy="180" rx="100" ry="8" fill="#050b14" opacity=".45" />
        <g transform="rotate(-4 120 100)">
          <rect x="56" y="16" width="136" height="162" rx="3" fill="#fffaf0" />
          <rect x="70" y="32" width="54" height="8" rx="2" fill="#1b2f4a" />
          {[56, 70, 84].map((y, i) => <path key={y} d={`M70 ${y} H${[150, 136, 158][i]}`} stroke="#c9c0b0" strokeWidth="4" strokeLinecap="round" />)}
          <text className="hand" x="70" y="164">we asked nicely</text>
          <g className="a-stamp">
            <rect x="76" y="100" width="98" height="38" rx="5" fill="none" stroke="#1f6b4f" strokeWidth="4" transform="rotate(-8 125 119)" />
            <text className="sign" x="125" y="129" fontSize="27" fill="#1f6b4f" transform="rotate(-8 125 119)" style={{ fill: "#1f6b4f" }}>PAID</text>
          </g>
        </g>
        <g className="a-press">
          <path d="M196 58 h40 l-6 34 h-28z" fill="url(#p-wood)" />
          <circle cx="216" cy="48" r="17" fill="url(#p-wood)" />
          <rect x="188" y="90" width="56" height="14" rx="3" fill="url(#p-navy)" />
        </g>
      </>
    ),
  },
  {
    name: "Sales pipeline",
    line: "Every deal from first call to retainer, and who brought it in.",
    page: "/pipeline",
    size: "wide",
    box: "0 0 560 190",
    alt: "A real pipe with four windows. The green diamond rolls from first call to forever.",
    art: (
      <>
        <ellipse cx="280" cy="180" rx="240" ry="8" fill="#050b14" opacity=".45" />
        {[110, 280, 450].map((x) => <path key={x} d={`M${x} 118 V180`} stroke="#15263d" strokeWidth="14" />)}
        <rect x="14" y="60" width="532" height="64" rx="8" fill="#0a1422" />
        <g className="a-roll">
          <g transform="translate(486 92)"><path className="a-spin" d="M0 -24 L19 0 L0 24 L-19 0Z" fill="#5fbf95" /></g>
        </g>
        <path fillRule="evenodd" fill="url(#p-pipe)" d="M14 52 H546 V132 H14Z M40 68 h92 v48 h-92z M172 68 h92 v48 h-92z M304 68 h92 v48 h-92z M436 68 h92 v48 h-92z" />
        <defs><linearGradient id="p-pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24405f" /><stop offset=".3" stopColor="#6484a8" /><stop offset="1" stopColor="#15263d" /></linearGradient></defs>
        {[6, 144, 276, 408, 538].map((x) => <rect key={x} x={x} y="44" width="16" height="96" rx="4" fill="#2f4d70" />)}
        {["first call", "quote", "yes!", "forever"].map((t, i) => (
          <g key={t} transform={`rotate(${[-3, 2, -2, 3][i]} ${86 + i * 132} 28)`}>
            <rect x={44 + i * 132} y="12" width="84" height="26" rx="2" fill="#fffaf0" />
            <text className="hand" x={86 + i * 132} y="31" textAnchor="middle">{t}</text>
          </g>
        ))}
      </>
    ),
  },
  {
    name: "Documents",
    line: "Written together, signed, and sent as a PDF.",
    page: "/documents",
    size: "one",
    box: "0 0 270 190",
    alt: "A contract being signed with a fountain pen. The small print says: we read this bit.",
    art: (
      <>
        <ellipse cx="135" cy="180" rx="100" ry="8" fill="#050b14" opacity=".45" />
        <rect x="62" y="22" width="140" height="156" rx="3" fill="#d6cdbd" transform="rotate(5 132 100)" />
        <rect x="58" y="16" width="140" height="162" rx="3" fill="#fffaf0" />
        <rect x="74" y="32" width="68" height="8" rx="2" fill="#1b2f4a" />
        {[54, 66, 78].map((y, i) => <path key={y} d={`M74 ${y} H${[182, 176, 150][i]}`} stroke="#c9c0b0" strokeWidth="4" strokeLinecap="round" />)}
        <text className="hand small" x="74" y="104">(we read this bit)</text>
        <path d="M74 156 H182" stroke="#8b8d8c" strokeWidth="1.5" />
        <path className="a-draw slow" pathLength="1" d="M80 148 q10 -26 16 -10 q-6 22 6 6 q8 -14 10 2 q4 10 12 -6 q8 -10 8 6 q6 6 14 -6 q10 -8 28 0" fill="none" stroke="#1f6b4f" strokeWidth="3" strokeLinecap="round" />
        <g className="a-pen">
          <g transform="translate(176 142) rotate(38)">
            <path d="M0 0 L-6 -18 H6Z" fill="#e9e2d5" />
            <rect x="-8" y="-76" width="16" height="60" rx="4" fill="url(#p-navy)" />
            <rect x="-8" y="-34" width="16" height="6" fill="#5fbf95" />
          </g>
        </g>
      </>
    ),
  },
  {
    name: "Logins vault",
    line: "Shared with the people who need it. Others ask.",
    page: "/vault",
    size: "one",
    box: "0 0 270 190",
    alt: "A safe with a turning dial. A sticky note reading password1 has been crossed out.",
    art: (
      <>
        <ellipse cx="135" cy="182" rx="98" ry="8" fill="#050b14" opacity=".45" />
        <path d="M58 168 h22 v14 h-22z M176 168 h22 v14 h-22z" fill="#0a1422" />
        <rect x="42" y="18" width="172" height="154" rx="12" fill="url(#p-navy)" />
        <rect x="56" y="32" width="144" height="126" rx="7" fill="#20385a" stroke="#0f1d30" strokeWidth="3" />
        <g transform="translate(116 96)">
          <circle r="36" fill="#e9e2d5" />
          <g className="a-dial">
            {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -33 V-26" stroke="#4b5a6c" strokeWidth="2.5" transform={`rotate(${i * 30})`} />)}
            <circle r="17" fill="url(#p-navy)" />
            <path d="M0 -9 L7 0 L0 9 L-7 0Z" fill="#5fbf95" />
            <path d="M0 -24 l5 7 h-10z" fill="#1f6b4f" />
          </g>
        </g>
        <path d="M176 78 v36" stroke="#e9e2d5" strokeWidth="9" strokeLinecap="round" />
        <g transform="rotate(8 212 42)">
          <rect x="168" y="14" width="88" height="52" rx="2" fill="#fffaf0" />
          <text className="hand" x="178" y="44">password1</text>
          <path className="a-draw" pathLength="1" style={at(700)} d="M174 41 q36 -7 74 -2" fill="none" stroke="#1f6b4f" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  {
    name: "Stack and suggestions",
    line: "Every tool you pay for, watched for outages, with better swaps suggested each week.",
    page: "/stack",
    size: "wide",
    box: "0 0 560 190",
    alt: "Two stacks of boxes. One box slides out, tagged: nobody has opened this since March.",
    art: (
      <>
        <ellipse cx="260" cy="182" rx="220" ry="8" fill="#050b14" opacity=".45" />
        {[
          ["accounts", 146, "p-cream"],
          ["website", 112, "p-navy"],
          ["phones", 44, "p-cream"],
          ["email", 10, "p-navy"],
        ].map(([t, y, f]) => (
          <g key={t as string}>
            <rect x="70" y={y as number} width="180" height="32" rx="4" fill={`url(#${f})`} />
            <text className="hand" x="88" y={(y as number) + 22} style={f === "p-navy" ? { fill: "#f4efe6" } : undefined}>{t}</text>
            <circle className="a-lamp" style={at((y as number) * 6)} cx="232" cy={(y as number) + 16} r="5" fill="#5fbf95" />
          </g>
        ))}
        <g className="a-out">
          <rect x="190" y="78" width="180" height="32" rx="4" fill="url(#p-wood)" />
          <text className="hand" x="208" y="100">that other app</text>
          <circle cx="352" cy="94" r="5" fill="#0d1a2c" />
          <path d="M370 94 q18 -2 22 -22" fill="none" stroke="#a9b4c2" strokeWidth="1.8" />
          <g transform="rotate(4 450 60)">
            <rect x="384" y="28" width="146" height="52" rx="3" fill="#fffaf0" />
            <text className="hand" x="396" y="50">nobody&rsquo;s opened</text>
            <text className="hand" x="396" y="69">this since March</text>
          </g>
        </g>
      </>
    ),
  },
  {
    name: "AI news, filtered",
    line: "What changed this week, and the one line that matters to you.",
    page: "/news",
    size: "wide",
    box: "0 0 560 190",
    alt: "A newspaper with every line struck out in marker except one, circled in green.",
    art: (
      <>
        <ellipse cx="280" cy="182" rx="230" ry="8" fill="#050b14" opacity=".45" />
        <g transform="rotate(-2 280 96)">
          <rect x="84" y="12" width="400" height="166" rx="2" fill="#ece4d6" />
          <rect x="78" y="8" width="400" height="166" rx="2" fill="#fffaf0" />
          <text className="sign" x="278" y="38" fontSize="24" letterSpacing="-.5">The Daily Everything</text>
          <path d="M94 48 H462" stroke="#33342f" strokeWidth="2" />
          {[0, 1, 2].map((c) => [0, 1, 2, 3, 4, 5].map((r) => {
            const key = c === 1 && (r === 2 || r === 3);
            const w = [112, 104, 110, 98, 112, 76][(r + c) % 6];
            return key ? null : (
              <g key={`${c}${r}`}>
                <path d={`M${96 + c * 126} ${66 + r * 18} h${w}`} stroke="#c9c0b0" strokeWidth="5" />
                <path className="a-draw" pathLength="1" style={at(100 + (r * 3 + c) * 60)} d={`M${93 + c * 126} ${66 + r * 18} h${w + 6}`} stroke="#1b2f4a" strokeWidth="11" />
              </g>
            );
          }))}
          <text className="hand" x="278" y="108" textAnchor="middle">this one&rsquo;s you</text>
          <path className="a-draw" pathLength="1" style={at(1250)} d="M222 104 q6 -22 60 -20 q56 2 54 22 q-4 20 -60 19 q-56 -2 -52 -24" fill="none" stroke="#5fbf95" strokeWidth="4" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  {
    name: "Budgets",
    line: "Say what you'll spend each month, change your mind, and watch the total keep up.",
    page: "/budgets",
    size: "wide",
    box: "0 0 560 190",
    alt: "Five jars of coins labelled wages, tax, ads, tools, and biscuits. The biscuits jar is over budget.",
    art: (
      <>
        <rect x="24" y="170" width="512" height="12" rx="3" fill="url(#p-wood)" />
        {([["wages", 5], ["tax", 4], ["ads", 2], ["tools", 3], ["biscuits", 8]] as const).map(([t, n], j) => (
          <g key={t} transform={`translate(${38 + j * 99} 0)`}>
            {Array.from({ length: n }, (_, k) => (
              <g key={k} transform={`translate(${44 + (k % 2 ? 7 : -7) + (k > 5 ? 8 : 0)} ${159 - k * 15})`}>
                <g className={k === 7 ? "biscuit" : undefined}>
                <g className="a-post" style={at(120 + j * 90 + k * 70)}>
                  <ellipse cy="5" rx="24" ry="8" fill="#9c7736" />
                  <ellipse rx="24" ry="8" fill="#e6c06a" stroke="#c79a45" strokeWidth="1.5" />
                </g>
                </g>
              </g>
            ))}
            <path d="M12 56 q-8 6 -8 18 v84 q0 12 12 12 h56 q12 0 12 -12 V74 q0 -12 -8 -18Z" fill="#cfe3f2" fillOpacity=".13" stroke="#a9b4c2" strokeWidth="2.5" />
            <path d="M14 80v66" stroke="#fff" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
            <g transform="rotate(-2 44 126)">
              <rect x="9" y="113" width="70" height="25" rx="2" fill="#fffaf0" />
              <text className="hand" x="44" y="131" textAnchor="middle">{t}</text>
            </g>
          </g>
        ))}
      </>
    ),
  },
  {
    name: "Meeting notes",
    line: "It listens to the call, then writes down who promised what.",
    page: "/meetings",
    size: "wide",
    box: "0 0 560 190",
    alt: "A cassette labelled Monday call beside a page of notes. The last note reads: fewer meetings.",
    art: (
      <>
        <ellipse cx="280" cy="182" rx="230" ry="7" fill="#050b14" opacity=".45" />
        <g transform="rotate(-4 150 100)">
          <rect x="36" y="32" width="226" height="142" rx="10" fill="url(#p-navy)" />
          <rect x="52" y="46" width="194" height="92" rx="5" fill="#fffaf0" />
          <rect x="52" y="82" width="194" height="12" fill="#5fbf95" />
          <text className="hand" x="149" y="72" textAnchor="middle">Monday call, again</text>
          <rect x="84" y="88" width="130" height="38" rx="19" fill="#14243b" />
          {[106, 192].map((x) => (
            <g key={x} className="a-spin">
              <circle cx={x} cy="107" r="14" fill="#f4efe6" />
              {[0, 60, 120].map((a) => <path key={a} d="M0 -13V13" transform={`translate(${x} 107) rotate(${a})`} stroke="#14243b" strokeWidth="3" />)}
              <circle cx={x} cy="107" r="6" fill="#14243b" />
            </g>
          ))}
          <path d="M82 174 l10 -24 h114 l10 24Z" fill="#101d31" />
          {[106, 192].map((x) => <circle key={x} cx={x} cy="163" r="4" fill="#3b587d" />)}
        </g>
        <g transform="rotate(3 410 96)">
          <rect x="302" y="14" width="206" height="164" rx="3" fill="#fffaf0" />
          {["pilot: yes, one depot", "Dan rings Rachel", "Priya sends the plan", "fewer meetings"].map((t, i) => (
            <g key={t} className="a-flip" style={at(300 + i * 260)}>
              <Dia x={322} y={41 + i * 36} s={0.7} />
              <text className="hand" x="338" y={47 + i * 36}>{t}</text>
            </g>
          ))}
          <path d="M336 160 q46 -5 98 0" fill="none" stroke="#a43d2f" strokeWidth="2.5" pathLength={1} className="a-draw" style={at(1500)} />
        </g>
      </>
    ),
  },
];

/** Each drawing plays once, as it's reached. After that only a few of them answer the pointer, and only if it stops. */
function TileCard({ t }: { t: Tile }) {
  const [ref, seen] = useSeen<HTMLLIElement>(0.45);
  const [poked, setPoked] = useState(false);
  const wait = useRef(0);
  const rest = () => {
    window.clearTimeout(wait.current);
    setPoked(false);
  };
  useEffect(() => () => window.clearTimeout(wait.current), []);
  return (
    <li ref={ref} className={`sb-${t.size}`}>
      <a
        href={teamDemo(t.page)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") wait.current = window.setTimeout(() => setPoked(true), 160);
        }}
        onPointerLeave={rest}
      >
        <svg className={`${seen ? "go" : ""}${poked ? " poke" : ""}`} viewBox={t.box} role="img" aria-label={t.alt}>
          {t.art}
        </svg>
        <span className="sb-tile-words">
          <strong>
            {t.name} <i className="dia" />
          </strong>
          <span>{t.line}</span>
        </span>
      </a>
    </li>
  );
}

export default function Tiles() {
  return (
    <Row className="sb-tiles" label="What's inside AISS Team">
      {TILES.map((t) => (
        <TileCard key={t.name} t={t} />
      ))}
    </Row>
  );
}
