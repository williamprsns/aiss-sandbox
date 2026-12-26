import { SITE, here, letter } from "@/app/sandboxes";
import { FooterMark, HeaderMark } from "@/components/Wordmark";

/** The same bar on every page: the logo and "Main site" lead back to AISS, "Sandbox" leads back here. */
export function Header({ page }: { page?: string }) {
  return (
    <header className="sb-bar">
      <div className="sb-wrap sb-bar-row">
        <HeaderMark />
        <a href={here("")} className="sb-bar-title" aria-current={page ? undefined : "page"}>
          Sandbox
        </a>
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
        </nav>
      </div>
    </footer>
  );
}
