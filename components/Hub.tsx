import { letter, teamDemo } from "@/app/sandboxes";
import Bench from "@/components/Bench";
import { Footer, Header } from "@/components/Chrome";
import Peek from "@/components/Peek";
import Slips from "@/components/Slips";
import Tiles, { Paint } from "@/components/Tiles";

/** The preview is one page with its pictures beside it. */
const photo = (name: string) => (process.env.NEXT_PUBLIC_PREVIEW ? `hero/${name}.webp` : `/hero/${name}.webp`);

export default function Hub() {
  return (
    <div className="sb">
      <Paint />
      <Header />
      <main>
        <section className="sb-hero">
          <div className="sb-wrap sb-hero-grid">
            <div>
              <h1>
                Already built.
                <br />
                <span>
                  Try any of it
                  <i className="dia" />
                </span>
              </h1>
              <p>
                The real tools we run AISS on, filled with made-up data. Press everything. You get your own private copy,
                wiped after two hours.
              </p>
              <a href={teamDemo("/")} className="button">
                Open AISS Team
              </a>
            </div>
            <Peek />
          </div>
          <img className="sb-spade" src={photo("spade")} alt="" />
        </section>

        <section className="sb-sec" aria-labelledby="team-title">
          <div className="sb-wrap">
            <h2 id="team-title">This is the one we use</h2>
            <p className="sb-lede">
              We run AISS on it and try every new idea here first, so it never stops changing. Yours would start from
              this, then become its own.
            </p>
            <Tiles />
            <p className="sb-small">Each picture opens the live demo at that page. The assistant in there answers from a script, so nothing you type goes to an AI model.</p>
          </div>
        </section>

        <section className="sb-sec sb-launch" aria-labelledby="quick-title">
          <div className="sb-wrap">
            <h2 id="quick-title">Got ten seconds?</h2>
            <p className="sb-lede">Four small jobs, each against the clock.</p>
            <Slips />
          </div>
        </section>

        <section className="sb-sec sb-shop" id="workshop" aria-labelledby="shop-title">
          <div className="sb-wrap">
            <h2 id="shop-title">In the workshop</h2>
            <p className="sb-lede">
              What&rsquo;s on the bench tonight. The chalk is the plan, and the colour is how much of it exists.
            </p>
            <Bench />
          </div>
        </section>

        <section className="sb-sec sb-cream sb-yours">
          <div className="sb-wrap">
            <h2>Want your own version?</h2>
            <p className="sb-lede">
              Trying it is free. When you want it for real, we connect your accounts, keep what you need, and build what&rsquo;s
              missing. No two end up the same.
            </p>
            <a href={letter()} className="button">
              Tell us what yours would do
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
