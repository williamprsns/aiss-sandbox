import Link from "next/link";
import { HeaderMark } from "@/components/Wordmark";
import { QUICK, SITE, TEAM_TOOLS, WORKSHOP, teamDemo } from "./sandboxes";

export default function Home() {
  return (
    <>
      <header className="hub-bar">
        <div className="hub-wrap hub-bar-row">
          <HeaderMark />
          <span className="hub-bar-title">Sandbox</span>
          <a href={`${SITE}/#contact`} className="hub-bar-cta">
            Make it yours
          </a>
        </div>
      </header>

      <main className="hub">
        <section className="hub-hero">
          <div className="hub-wrap hub-hero-grid">
            <div>
            <p className="hub-kicker">
              <i className="dia" /> Everything here is real software, running on made-up data
            </p>
            <h1>
              Already built.
              <br />
              <span>Try any of it.</span>
            </h1>
            <p className="hub-lede">
              These are the tools we run AISS on. Open one, click everything, break nothing: each visitor gets their own
              private copy, wiped after two hours.
            </p>
            <a href={teamDemo("/")} className="button button-green hub-go">
              Open the whole of AISS Team
            </a>
            </div>
            <a href={teamDemo("/emails")} className="hub-shot" aria-label="Open the AISS Team demo on Emails">
              <span className="hub-shot-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>AISS Team · demo preview</span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/team-emails.webp" alt="" width={1280} height={850} />
            </a>
          </div>
        </section>

        <section className="hub-wrap hub-sec" aria-labelledby="team-title">
          <div className="hub-sec-head">
            <h2 id="team-title">AISS Team, one part at a time</h2>
            <p>Our own operations platform. Each tile opens the demo on that page.</p>
          </div>
          <ul className="hub-grid">
            {TEAM_TOOLS.map((t, i) => (
              <li key={t.slug} style={{ ["--i" as string]: i }}>
                <a href={teamDemo(t.page)} className={`hub-tile art-${t.art}`}>
                  <span className="hub-art" aria-hidden="true" />
                  <span className="hub-name">{t.name}</span>
                  <span className="hub-line">{t.line}</span>
                  <span className="hub-open">
                    Open demo <i className="dia" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="hub-ai">
            <i className="dia" /> The AI assistant in the demo answers from a script, so nothing you type is sent to an
            AI model. Ask it something it can&rsquo;t do and it will tell you so.
          </p>
        </section>

        <section className="hub-wrap hub-sec" aria-labelledby="quick-title">
          <div className="hub-sec-head">
            <h2 id="quick-title">Quick demos</h2>
            <p>Single jobs, done in front of you, in a few seconds.</p>
          </div>
          <ul className="hub-quick">
            {QUICK.map((q) => (
              <li key={q.slug}>
                <Link href={`/${q.slug}/`}>
                  <span className="hub-name">{q.name}</span>
                  <span className="hub-line">{q.line}</span>
                  <span className="hub-open">
                    Try it <i className="dia" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="hub-wrap hub-sec" aria-labelledby="shop-title">
          <div className="hub-sec-head">
            <h2 id="shop-title">In the workshop</h2>
            <p>Built or being built, and coming here with made-up data.</p>
          </div>
          <ul className="hub-shop">
            {WORKSHOP.map((w) => (
              <li key={w.name}>
                <span className="hub-name">{w.name}</span>
                <span className="hub-line">{w.line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="hub-yours">
          <div className="hub-wrap">
            <h2>Want it for your team?</h2>
            <p>
              Trying it is free. Using it for real means we set it up for you: we connect your inboxes, calendars and
              accounts, bring your team on, and change whatever doesn&rsquo;t fit how your business works. A tent hire
              company needs different things from a dental practice, so no two versions end up the same.
            </p>
            <a href={`${SITE}/#contact`} className="button button-green">
              Tell us what you&rsquo;d change
            </a>
          </div>
        </section>
      </main>

      <footer className="hub-foot hub-wrap">
        <span>AISS. You ask, it&rsquo;s done.</span>
        <a href={SITE}>aiss.studio</a>
      </footer>
    </>
  );
}
