import { PLAY_URL } from "@/lib/stores";
import Link from "next/link";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { FeatureCard } from "./FeatureCard";
import { WaitlistForm } from "./WaitlistForm";
import type { WaitlistText } from "@/lib/waitlist";

export type LocalHomeText = {
  badge: string;
  h1: string;
  tagline: string;
  join: string;
  play: string;
  whoTitle: string;
  who: string;
  doesTitle: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  cards: { title: string; body: string }[];
  waitlistTitle: string;
  waitlistIntro: string;
  noscript: string;
  privacyNote: string;
  privacyLink: string;
  notTitle: string;
  not: string;
};

/** A home page in one language: the same sections as the Kannada page. */
export function LocalHome({
  lang,
  text: t,
  form,
}: {
  lang: string;
  text: LocalHomeText;
  form: WaitlistText;
}) {
  return (
    <div lang={lang} className="[overflow-wrap:anywhere]">
      <section>
        <Badge tone="accent">{t.badge}</Badge>
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">{t.h1}</h1>
        <p className="mt-3 text-lg text-muted">{t.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {PLAY_URL && <Button href={PLAY_URL}>{t.play}</Button>}
          <Button href="#waitlist">{t.join}</Button>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.whoTitle}</h2>
        <p className="mt-3 text-lg">{t.who}</p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.doesTitle}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {t.cards.map((c) => (
            <FeatureCard key={c.title} title={c.title}>
              {c.body}
            </FeatureCard>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.faqTitle}</h2>
        <div className="mt-4 space-y-6">
          {t.faq.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-semibold">{f.question}</h3>
              <p className="mt-1 text-muted">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="waitlist" className="mt-12 scroll-mt-20 rounded-lg bg-surface-2 p-6">
        <h2 className="text-2xl font-bold">{t.waitlistTitle}</h2>
        <p className="mt-2 text-muted">{t.waitlistIntro}</p>
        <div className="mt-4">
          <WaitlistForm source={lang} text={form} />
          <noscript>
            <p className="mt-3 font-semibold">{t.noscript}</p>
          </noscript>
        </div>
        <p className="mt-4 text-sm text-muted">{t.privacyNote}</p>
        <Link
          href="/privacy/"
          className="inline-flex min-h-11 items-center text-sm text-muted underline"
        >
          {t.privacyLink}
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.notTitle}</h2>
        <p className="mt-3 text-lg">{t.not}</p>
      </section>
    </div>
  );
}
