import Link from "next/link";

export default function Frame({
  title,
  tone,
  children,
}: {
  title: string;
  tone: "paper" | "night" | "mint" | "vault";
  children: React.ReactNode;
}) {
  return (
    <div className={`sbx sbx-${tone}`}>
      <header className="sbx-bar">
        <Link href="/" className="sbx-home" aria-label="AISS Sandbox home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wordmark.svg" alt="AISS" />
          <span>Sandbox</span>
        </Link>
        <span className="sbx-title">
          <i className="dia" /> {title}
        </span>
        <span className="sbx-modes">
          <span className="sbx-mode on">Live demo</span>
          <button type="button" className="sbx-mode" disabled title="Client log-ins open soon">
            Log in
          </button>
        </span>
      </header>
      <main className="sbx-main">{children}</main>
      <p className="sbx-note">
        Live demo with made-up data. <a href="https://aiss.studio/#contact">Want the real one?</a>
      </p>
    </div>
  );
}
