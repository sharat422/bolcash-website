import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { FeatureCard } from "@/components/FeatureCard";
import { JsonLd } from "@/components/JsonLd";
import { WaitlistForm } from "@/components/WaitlistForm";
import { pageMeta } from "@/lib/meta";
import {
  FAQ_ITEMS,
  HOME_KEYWORDS,
  faqJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
} from "@/lib/seo";

const tagline =
  "End-to-end cash management for FMCG distributors, agencies and manufacturers in India: beat-wise ledger, credit billing, collections, promise-to-pay and a daily cash close that reconciles cash, UPI and credit.";

const base = pageMeta({
  slug: "",
  title: "Bolcash — cash management for FMCG distributors in India",
  description:
    "Cash management for FMCG distributors in India: beat-wise ledger, credit billing, collections, promise-to-pay, voice entry, bill scan, GST invoices with Tally export, and daily cash close.",
  keywords: HOME_KEYWORDS,
});

export const metadata: Metadata = {
  ...base,
  title: { absolute: "Bolcash — cash management for FMCG distributors in India" },
  openGraph: {
    ...base.openGraph,
    title: "Bolcash — cash management for FMCG distributors in India",
    description: tagline,
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={softwareApplicationJsonLd()} />
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={faqJsonLd()} />

      <section className="rounded-2xl bg-surface-2 p-6 md:p-10">
        <Badge tone="accent">Founding distributors</Badge>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold md:text-5xl">
          Close every beat&apos;s cash tonight. Know who owes what tomorrow.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="#waitlist">Request a founding distributor demo</Button>
          <Button href="#workflow" variant="outline">See the daily workflow</Button>
        </div>
        <p className="mt-4 text-sm text-muted">
          Tally stays. Bolcash runs the beat day: billing, collections, promises and cash close.
        </p>
      </section>

      <section id="workflow" className="mt-14 scroll-mt-20">
        <h2 className="text-2xl font-bold">See the work, not just a feature list</h2>
        <p className="mt-2 text-muted">One distributor day, end to end.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          <FeatureCard title="1. Beat ledger">Retailers by beat. Staff see only their own beat; balances stay separate.</FeatureCard>
          <FeatureCard title="2. Credit billing">Bill the retailer, record part-payment against the exact bill.</FeatureCard>
          <FeatureCard title="3. Collections + promises">Cash/UPI collected, promise-to-pay date set for the balance.</FeatureCard>
          <FeatureCard title="4. Daily cash close">Cash, UPI, credit given and collected reconciled every evening.</FeatureCard>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">Zero-typing entry</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <FeatureCard title="🎤 Voice entry">Speak the entry — retailer, amount, promise date. Bolcash records it for confirmation.</FeatureCard>
          <FeatureCard title="📸 Scan bill">Photograph a bill. Amount, date and GST details are read for you to confirm.</FeatureCard>
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-line bg-surface p-6 md:p-8">
        <h2 className="text-2xl font-bold">Start with a 7-day parallel run</h2>
        <p className="mt-3 text-lg text-muted">
          Paper and Tally continue. Bolcash runs beside them on one beat. Compare cash, dues and
          promises every evening — switch only when the numbers match. We help set up your
          retailers from your Excel, Tally export or beat book.
        </p>
        <div className="mt-5"><Button href="#waitlist">Be a founding distributor</Button></div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">Who it is for</h2>
        <p className="mt-3 text-lg">FMCG distributors, agencies and manufacturers with salesmen on beats and retailers on credit.</p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Questions distributors ask</h2>
        <div className="mt-4 space-y-6">
          {FAQ_ITEMS.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-semibold">{f.question}</h3>
              <p className="mt-1 text-muted">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="waitlist" className="mt-12 scroll-mt-20 rounded-lg bg-surface-2 p-6">
        <h2 className="text-2xl font-bold">Request a founding distributor demo</h2>
        <p className="mt-2 text-muted">Tell us about your beats. We will message you to plan a demo and a 7-day parallel run.</p>
        <div className="mt-4">
          <WaitlistForm source="home" />
          <noscript>
            <p className="mt-3 font-semibold">Please turn on JavaScript to request a demo.</p>
          </noscript>
        </div>
        <p className="mt-4 text-sm text-muted">
          We use your details only to contact you about the demo.
        </p>
        <Link
          href="/privacy/"
          className="inline-flex min-h-11 items-center text-sm text-muted underline"
        >
          Privacy policy
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">What Bolcash does not do</h2>
        <p className="mt-3 text-lg">
          No bank login. No money movement. Your data and export are always free.
        </p>
      </section>
    </>
  );
}
