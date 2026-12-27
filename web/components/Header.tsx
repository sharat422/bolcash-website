import Link from "next/link";
import { sections } from "@/lib/nav";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const link =
  "inline-flex min-h-11 items-center rounded-md px-3 text-[0.95rem] font-medium text-ink hover:bg-surface-2";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface">
      <div className="site-width flex items-center gap-2 py-3 lg:gap-6 lg:py-4">
        <Link
          href="/"
          aria-label="Bolcash — home"
          className="mr-auto inline-flex min-h-11 items-center"
        >
          <Logo />
        </Link>
        <nav aria-label="Main" className="mr-auto hidden items-center gap-2 lg:flex">
          {sections.map((s) => (
            <a key={s.href} href={s.href} className={link}>
              {s.label}
            </a>
          ))}
        </nav>
        <details className="relative hidden lg:block">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium">
            <Icon name="globe" size={18} /> Languages <Icon name="down" size={16} />
          </summary>
          <LanguageSwitcher className="absolute right-0 mt-2 w-40 flex-col rounded-lg border border-line bg-surface p-2 shadow-lg" />
        </details>
        <Button href="/#waitlist" className="gap-2 whitespace-nowrap max-sm:px-2 max-sm:text-sm">
          Request a demo{" "}
          <span className="hidden sm:block">
            <Icon name="arrow" size={18} />
          </span>
        </Button>
        {/* Menu uses <details>, so it works without JavaScript. */}
        <details className="relative lg:hidden">
          <summary
            aria-label="Menu"
            className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-md border border-line text-ink"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 5h14M3 10h14M3 15h14" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-2 w-64 max-h-[70vh] overflow-y-auto rounded-lg border border-line bg-surface p-2 shadow-lg">
            <nav aria-label="Main (menu)" className="flex flex-col">
              {sections.map((s) => (
                <a key={s.href} href={s.href} className={link}>
                  {s.label}
                </a>
              ))}
            </nav>
            <LanguageSwitcher className="mt-1 flex-wrap border-t border-line pt-1" />
          </div>
        </details>
      </div>
    </header>
  );
}
