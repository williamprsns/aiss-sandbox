import Link from "next/link";
import { SANDBOXES } from "./sandboxes";

export default function Home() {
  return (
    <main className="idx">
      <header className="idx-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wordmark.svg" alt="AISS" className="idx-logo" />
        <h1>Sandbox</h1>
        <p>Working versions of what we build. Press a live demo, or log in to your own.</p>
      </header>
      <ul className="idx-grid">
        {SANDBOXES.map((s, i) => (
          <li key={s.slug} className={`tile tile-${s.tone}${i === 0 ? " tile-wide" : ""}`}>
            <span className="tile-n">{String(i + 1).padStart(2, "0")}</span>
            <h2>{s.name}</h2>
            <p>{s.line}</p>
            <div className="tile-actions">
              {s.ready ? (
                <Link href={`/${s.slug}/`} className="button">
                  Live demo
                </Link>
              ) : (
                <span className="tile-soon">In the workshop</span>
              )}
              <button className="ghost" disabled title="Client log-ins open soon">
                Log in
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
