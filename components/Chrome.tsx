import { PRIVACY, SITE, letter } from "@/app/sandboxes";
import { FooterMark, HeaderMark } from "@/components/Wordmark";

/** The same bar on every page: the logo leads back to the sandbox's front page, "Main site" to AISS. */
export function Header({ page }: { page?: string }) {
  return (
    <header className="sb-bar">
      <div className="sb-wrap sb-bar-row">
        <HeaderMark />
        {page && <span className="sb-bar-page">{page}</span>}
        <nav aria-label="Main">
          <a href={SITE}>
            <span aria-hidden="true">&larr; </span>Main site
          </a>
          <a href={letter()}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="sb-foot">
      <div className="sb-wrap">
        <FooterMark />
        <p>AISS. You ask, it&rsquo;s done.</p>
        <nav aria-label="Footer">
          <a href={SITE}>Main site</a>
          <a href={`${SITE}work/`}>Work</a>
          <a href={letter()}>Contact</a>
          <a href={PRIVACY}>Privacy</a>
        </nav>
        {/* Keep the same as COMPANY in the aiss-site repo's lib/links.ts. */}
        <p className="sb-foot-legal">
          AISS Limited. Registered in England and Wales, number 17659915. Registered office: The Courtyard, Shoreham Road, Upper Beeding, Steyning, West Sussex, BN44 3TN.
        </p>
      </div>
    </footer>
  );
}
