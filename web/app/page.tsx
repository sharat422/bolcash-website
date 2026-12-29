import Link from "next/link";
import type { Metadata } from "next";
import { BeatTour } from "@/components/BeatTour";
import { Button } from "@/components/Button";
import { CollectionPreview } from "@/components/CollectionPreview";
import { FAQ } from "@/components/FAQ";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { WaitlistForm } from "@/components/WaitlistForm";
import { pageMeta } from "@/lib/meta";
import { PLAY_URL } from "@/lib/stores";
import { DEMO_TEXT } from "@/lib/waitlist";
import { FAQ_ITEMS, HOME_KEYWORDS, organizationJsonLd, softwareApplicationJsonLd } from "@/lib/seo";

const title = "Bolcash — FMCG Distributor App for Collections & Retailer Dues";
export const metadata: Metadata = {
  ...pageMeta({
    slug: "",
    title,
    description:
      "Track retailer bills, cash and UPI collections, outstanding dues and payment promises by beat. Bolcash is an Android khata app for FMCG distributors in India.",
    keywords: HOME_KEYWORDS,
  }),
  title: { absolute: title },
};

const benefits = [
  ["offline", "Works offline", "Sync when connected"],
  ["languages", "Indian languages", "Speak or type entries"],
  ["export", "Tally export", "Share records with your CA"],
  ["shield", "No bank login", "Your money stays with you"],
] as const;

const entryMethods = [
  [
    "mic",
    "Voice entry",
    "“Meena Stores paid six thousand by UPI.”",
    "Say the shop name, amount and payment method. Check the entry before you save it.",
  ],
  [
    "scan",
    "Bill scanning",
    "A paper bill arrives with the delivery.",
    "Take a photo and check the amount, date and GST details Bolcash reads from the bill.",
  ],
  [
    "chat",
    "Ask Bolcash",
    "“Who promised to pay on Friday?”",
    "Ask about your collections and outstanding dues. The assistant can read your khata but cannot change it.",
  ],
] as const;

export default function Home() {
  return (
    <div className="landing">
      <JsonLd data={softwareApplicationJsonLd()} />
      <JsonLd data={organizationJsonLd()} />
      <section className="hero">
        <div className="site-width grid items-center gap-8 pb-12 pt-8 sm:max-lg:max-w-xl lg:grid-cols-[1.04fr_1fr] lg:gap-12 lg:py-16">
          <div>
            <p className="eyebrow">For FMCG distributors in India</p>
            <h1>
              Know what’s paid.
              <br />
              Know what’s{" "}
              <span className="relative inline-block text-saffron">
                due.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-[.13em] -left-[4%] w-[108%] text-gold"
                  viewBox="0 0 170 16"
                >
                  <path fill="currentColor" d="M1 11Q64-8 166 7q6 2 0 4Q82 5 5 16Z" />
                </svg>
              </span>
            </h1>
            <p className="max-w-lg text-base text-muted sm:text-lg lg:text-xl">
              With Bolcash, track each salesman’s cash and UPI collections by beat. Match payments
              to bills and see each retailer’s outstanding dues at day-end.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2 sm:gap-4">
              <Button href="#waitlist" className="gap-2 py-3 max-sm:px-2.5 max-sm:text-sm">
                Request a demo{" "}
                <span className="hidden min-[350px]:block">
                  <Icon name="arrow" size={18} />
                </span>
              </Button>
              <a
                href="#workflow"
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-md border border-line bg-surface px-2 text-sm font-semibold hover:border-primary sm:px-5 sm:py-3 sm:text-base"
              >
                How it works{" "}
                <span className="hidden min-[350px]:block">
                  <Icon name="down" size={17} />
                </span>
              </a>
            </div>
            {PLAY_URL && (
              <a
                href={PLAY_URL}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
              >
                Join open testing on Google Play <Icon name="arrow" size={17} />
              </a>
            )}
          </div>
          <CollectionPreview />
        </div>
      </section>
      <div className="border-y border-line bg-surface">
        <ul className="site-width grid grid-cols-2 gap-y-6 py-7 lg:grid-cols-4 lg:divide-x lg:divide-line lg:py-9">
          {benefits.map(([icon, label, caption]) => (
            <li
              key={label}
              className="flex flex-col gap-2 px-2 sm:flex-row sm:items-center sm:gap-4 lg:justify-center"
            >
              <span className="text-primary">
                <Icon name={icon} size={30} />
              </span>
              <div>
                <p className="font-bold tracking-tight lg:text-lg">{label}</p>
                <p className="text-sm text-muted">{caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="site-width">
        <BeatTour />
        <section className="border-t border-line py-14 lg:py-20">
          <p className="eyebrow">On the beat</p>
          <h2 className="section-title">Less typing at the counter</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3 lg:gap-14">
            {entryMethods.map(([icon, label, example, copy]) => (
              <div key={label}>
                <h3 className="flex items-center gap-3 font-semibold text-primary">
                  <Icon name={icon} size={22} />
                  {label}
                </h3>
                <p className="my-3 text-xl font-bold tracking-tight lg:text-2xl">{example}</p>
                <p className="text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="grid items-start gap-8 border-t border-line py-14 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-20">
          <div>
            <p className="eyebrow">Business types</p>
            <h2 className="section-title">How do you sell?</h2>
            <div className="mt-6 divide-y divide-line">
              {[
                ["distributor", "Distributors", "Match each payment to a retailer’s bill."],
                ["agency", "Agencies", "Follow up on late payments by party."],
                ["wholesale", "Wholesalers", "Keep track of stock and buyer balances."],
                ["manufacturing", "Manufacturers", "Review dealer dues alongside stock."],
              ].map(([slug, name, detail]) => (
                <a
                  key={slug}
                  href={`/business/${slug}/`}
                  className="flex items-center justify-between gap-3 py-4 hover:text-primary"
                >
                  <div>
                    <h3 className="font-bold">{name}</h3>
                    <p className="text-sm text-muted">{detail}</p>
                  </div>
                  <Icon name="arrow" />
                </a>
              ))}
            </div>
            <Link
              href="/business/"
              className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
            >
              All business types
            </Link>
          </div>
          <FAQ items={FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }))} />
        </section>
        <section className="grid items-center gap-6 rounded-3xl bg-surface-2 p-5 sm:p-9 lg:grid-cols-2 lg:gap-16 lg:p-14">
          <div>
            <p className="eyebrow">Founding distributors</p>
            <h2 className="section-title">Try Bolcash on one beat</h2>
            <p className="mt-5 text-lg">
              Request a demo and we’ll message you to plan a 7-day parallel run.
            </p>
            <ul className="my-6 space-y-4">
              {[
                "Start with retailers from Excel, a Tally export or your beat book.",
                "Keep using paper and Tally while you compare cash, dues and payment promises each evening.",
                "Switch when the numbers match.",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-1 text-positive">
                    <Icon name="check" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">
              No bank login. No money movement. Your data and export are always free.
            </p>
          </div>
          <div id="waitlist" className="min-w-0 scroll-mt-3 rounded-lg bg-surface p-5 sm:p-8">
            <h3 className="mb-5 text-2xl font-bold tracking-tight">Request a demo</h3>
            <WaitlistForm source="home-demo" text={DEMO_TEXT} />
            <noscript>
              <p className="mt-3 font-semibold">Please turn on JavaScript to request a demo.</p>
            </noscript>
            <Link
              href="/privacy/"
              className="mt-2 inline-flex min-h-11 items-center text-sm text-muted underline"
            >
              Privacy policy
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
