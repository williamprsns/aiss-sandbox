"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WM } from "@/lib/wordmark";
import { here } from "@/app/sandboxes";

type Tone = "light" | "dark";

/**
 * The AISS wordmark, letter by letter. Folded, only the A and its diamond remain; unfolding,
 * the I-beam and the two Ss type themselves back out. The diamond flips every time.
 */
export function Wordmark({ folded, tone, className }: { folded: boolean; tone: Tone; className?: string }) {
  const id = useId();
  const ink = tone === "light" ? "#FFFFFF" : "#13233A";
  const shadow = tone === "light" ? "#2C4363" : "#C3CEDA";
  const diamond = tone === "light" ? "#5FBF95" : "#1F6B4F";
  const letters: [keyof typeof WM, number][] = [
    ["I", 0],
    ["S1", 1],
    ["S2", 2],
  ];
  return (
    <span className={`wm${folded ? " folded" : ""}${className ? ` ${className}` : ""}`}>
      <svg viewBox="-10 -10 236.8 123" aria-hidden="true">
        <g className="wm-a">
          <path d={WM.A} fill={shadow} transform="translate(1.6 1.6)" />
          <path d={WM.A} fill={ink} />
        </g>
        {letters.map(([k, n]) => (
          <g key={k} className="wm-l" style={{ ["--n" as string]: n }}>
            <path d={WM[k]} fill={shadow} transform="translate(1.6 1.6)" />
            <path d={WM[k]} fill={ink} />
          </g>
        ))}
        {/* The A as it is on the phone icon, shown once folded. */}
        <g className="wm-icon">
          <mask id={`${id}m`}>
            <rect x="-10" y="-10" width="120" height="123" fill="#fff" />
            <path d="M42 46 L56 61.5 L42 77 L28 61.5Z" fill="#000" />
          </mask>
          <g mask={`url(#${id}m)`} fillRule="evenodd">
            <path d={WM.icon} fill={shadow} transform="translate(1.6 1.6)" />
            <path d={WM.icon} fill={ink} />
          </g>
          <path d="M42 49.5 L52.5 61.5 L42 73.5 L31.5 61.5Z" fill={diamond} />
        </g>
        <g className="wm-d">
          <path d={WM.diamond} fill={diamond} />
        </g>
      </svg>
      <span className="sr-only">AISS</span>
    </span>
  );
}

/**
 * The sandbox's own logo: AISS standing in a real sandbox, spade included. Folded, the box closes up
 * around the A; unfolding, the spade is pushed along and the I and the two Ss come up out of the sand.
 */
export function SandboxMark({ folded }: { folded: boolean }) {
  const clip = `${useId()}s`;
  const letters: [keyof typeof WM, number][] = [["I", 0], ["S1", 1], ["S2", 2]];
  return (
    <span className={`sandmark${folded ? " folded" : ""}`}>
      <svg viewBox="-22 -14 292 164" aria-hidden="true">
        <rect x="-16" y="74" width="280" height="40" fill="#6f4f2e" className="sandmark-back" />
        <path d={WM.A} fill="#2C4363" transform="translate(1.6 1.6)" />
        <path d={WM.A} fill="#fff" />
        <path d={WM.diamond} fill="#5FBF95" className="sandmark-d" />
        <clipPath id={clip}>
          <rect x="60" y="-14" width="210" height="126" />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
        {letters.map(([k, n]) => (
          <g key={k} className="sandmark-l" style={{ ["--n" as string]: n }}>
            <path d={WM[k]} fill="#2C4363" transform="translate(1.6 1.6)" />
            <path d={WM[k]} fill="#fff" />
          </g>
        ))}
        </g>
        <g className="sandmark-slide">
          <g className="sandmark-spade">
            <path d="M237 2h16a5 5 0 0 1 5 5v3a13 13 0 0 1-26 0V7a5 5 0 0 1 5-5Zm1.5 6.5a6.5 6.5 0 0 0 13 0Z" fill="#5FBF95" fillRule="evenodd" />
            <rect x="241.5" y="20" width="7" height="50" fill="#5FBF95" />
            <path d="M230 66h30v26q0 14-15 22-15-8-15-22Z" fill="#3f9c76" />
          </g>
        </g>
        <path d="M-16 96q14-10 31-5t30 1 34-3 33 5 35-6 32 5 34-4 30 4 21-3v32H-16Z" fill="#e6c48a" />
        <path d="M2 100h3m20 3h3m24-5h3m30 6h3m26-6h3m30 5h3m29-5h3m24 6h3m23-6h3" stroke="#b98f52" strokeWidth="3.5" />
        <rect x="-16" y="107" width="280" height="38" fill="#a8763f" />
        <path d="M-16 109.5h280" stroke="#c99659" strokeWidth="5" />
        <text x="112" y="137.5" textAnchor="middle" className="sandmark-word">sandbox</text>
        <rect x="-22" y="101" width="13" height="49" rx="2" fill="#7d5429" />
        <g className="sandmark-slide">
          <rect x="257" y="101" width="13" height="49" rx="2" fill="#7d5429" />
        </g>
      </svg>
      <span className="sr-only">AISS Sandbox</span>
    </span>
  );
}

/**
 * The header's mark, which leads back to the sandbox's front page. Folds as you read down, and
 * unfolds the moment you scroll back up, reach the top, or point at it.
 */
export function HeaderMark() {
  const [folded, setFolded] = useState(false);
  const [hover, setHover] = useState(false);

  // Measured from where the reader last turned round, not frame by frame: a slow nudge on a
  // trackpad still counts, and one jumpy frame doesn't.
  useEffect(() => {
    const ENOUGH = 16;
    let raf = 0;
    let isFolded = false;
    let turn = window.scrollY;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      turn = isFolded ? Math.max(turn, y) : Math.min(turn, y);
      const next = y >= 120 && (isFolded ? y > turn - ENOUGH : y > turn + ENOUGH);
      if (next === isFolded) return;
      isFolded = next;
      turn = y;
      setFolded(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    if (window.scrollY >= 120) turn = 0;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("head-folded", folded);
  }, [folded]);

  return (
    <a
      href={here("")}
      aria-label="AISS Sandbox home"
      className="brand"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <SandboxMark folded={folded && !hover} />
    </a>
  );
}

/** The footer's mark: folded until it scrolls into view, then types itself out. */
export function FooterMark() {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.8 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref}>
      <Wordmark folded={!seen} tone="dark" className="wm-foot" />
    </span>
  );
}
