import Link from "next/link";
import { languages, legal, sections } from "@/lib/nav";
import { Logo } from "./Logo";

const link =
  "inline-flex min-h-11 min-w-11 items-center text-muted hover:text-primary hover:underline";

function Links({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      <ul className="mt-1">
        {items.map((i) => (
          <li key={i.href}>
            <a href={i.href} className={link}>
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 border-t border-line bg-surface">
      <div className="site-width grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label="Bolcash home" className="inline-flex min-h-11 items-center">
            <Logo />
          </Link>
          <p className="mt-3 max-w-xs text-muted">
            A beat-wise khata for FMCG distributors in India.
          </p>
        </div>
        <Links
          title="Explore"
          items={[...sections, { label: "Download Bolcash", href: "/download/" }]}
        />
        <Links title="About and legal" items={legal} />

        <div>
          <h2 className="text-base font-semibold text-ink">Grievance contact</h2>
          <p className="mt-2 text-muted">
            Grievance Officer
            <br />
            <a className={link} href="mailto:privacy@bolcash.com">
              privacy@bolcash.com
            </a>
          </p>
          <Link
            href="/contact/"
            className="inline-flex min-h-11 items-center text-muted hover:text-primary hover:underline"
          >
            Contact and grievance page
          </Link>
        </div>
      </div>
      <div className="site-width flex flex-wrap items-center justify-between gap-3 border-t border-line py-4 text-sm text-muted">
        <span>© BolCash</span>
        <nav aria-label="Languages" className="flex flex-wrap gap-x-4">
          {languages.map((l) => (
            <a key={l.code} href={l.href} hrefLang={l.code} lang={l.code} className={link}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
