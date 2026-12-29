import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { PLAY_URL } from "@/lib/stores";
import { DownloadCTA } from "@/components/DownloadCTA";
import { FeatureCard } from "@/components/FeatureCard";
import { pageMeta } from "@/lib/meta";
import { FEATURES_KEYWORDS } from "@/lib/seo";

export const metadata = pageMeta({
  slug: "features",
  title: "Salesman Collections, GST Billing & Van Stock",
  description:
    "Track salesman collections, reconcile cash and UPI payments, check van stock and create GST invoices with Tally export for your distribution business.",
  keywords: FEATURES_KEYWORDS,
});

export default function Features() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features/" },
        ]}
      />
      <section className="mt-5 rounded-3xl bg-surface-2 p-6 sm:p-10">
        <p className="eyebrow">For FMCG distributors</p>
        <h1 className="section-title">BolCash features</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Follow a retailer’s bill from the first sale to the evening cash count. Explore how
          Bolcash helps your team on the road and your accountant in the office.
        </p>
        {PLAY_URL && (
          <a
            href="#download"
            className="inline-flex min-h-11 items-center font-semibold text-primary underline"
          >
            Try Android open testing
          </a>
        )}
        <nav aria-label="Browse features" className="mt-5 flex flex-wrap gap-x-6">
          {[
            ["billing", "Bills and stock"],
            ["accounts", "Accounts"],
            ["voice", "Voice and offline"],
            ["reminders", "Reminders"],
            ["reports", "Team and reports"],
          ].map(([id, name]) => (
            <a
              key={name}
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline"
              href={`#${id}`}
            >
              {name} <Icon name="down" size={15} />
            </a>
          ))}
        </nav>
      </section>

      <h2 className="mt-10 text-2xl font-bold">For beats and routes</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <FeatureCard title="Beat or route ledger" icon={<Icon name="store" size={24} />}>
          A separate ledger for each beat or route — one salesman&apos;s collections never mix with
          another&apos;s.
        </FeatureCard>
        <FeatureCard title="Beat collections" icon={<Icon name="check" size={24} />}>
          Collections matched to the retailer&apos;s bill, including UPI payments, reconciled by
          hand against the bill. Bolcash never holds or moves your money.
        </FeatureCard>
        <FeatureCard title="Reconcile the daily close" icon={<Icon name="calendar" size={24} />}>
          Compare the cash in hand with the collections you recorded. Check UPI payments and
          outstanding credit for each beat.
        </FeatureCard>
      </div>

      <h2 id="billing" className="mt-10 text-2xl font-bold">
        Bills, schemes and stock
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FeatureCard title="Item bills with schemes">
          Make a bill for a retailer. Your schemes are applied on the bill, and the amount goes to
          the retailer&apos;s ledger.
        </FeatureCard>
        <FeatureCard title="Stock and van stock">
          Items in, items sold, items left, in the godown and in each salesman&apos;s van.
        </FeatureCard>
      </div>

      <h2 id="accounts" className="mt-10 text-2xl font-bold">
        For your CA
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FeatureCard title="GST invoices and CA/Tally export">
          GST invoices, credit notes and GST reports, with export for your CA and Tally.
        </FeatureCard>
        <FeatureCard title="Purchase GST check">
          Compare your purchase bills with the GSTR-2B file your CA gives you.
        </FeatureCard>
        <FeatureCard title="Accountant access">
          Give your accountant a view-only login. They can read and export, not change.
        </FeatureCard>
        <FeatureCard title="Import your old records">
          Bring in an old khata and a bank statement file (CSV or Excel), then match the lines by
          hand.
        </FeatureCard>
      </div>

      <h2 id="voice" className="mt-10 text-2xl font-bold">
        Talk to it, in your language
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FeatureCard title="Voice entry">
          Say an entry aloud. Bolcash reads it, and you check it before it is saved.
        </FeatureCard>
        <FeatureCard title="Ask the assistant">
          Ask about your own business: who owes you, what came in. It only reads your records and
          cannot change them.
        </FeatureCard>
        <FeatureCard title="Your language">
          English, Hindi, Hinglish, Telugu, Tamil, Kannada, Malayalam, Marathi, Gujarati, Bengali
          and Punjabi.
        </FeatureCard>
        <FeatureCard title="Works offline">
          Add entries without a network. They upload when you are back online.
        </FeatureCard>
      </div>

      <h2 id="reminders" className="mt-10 text-2xl font-bold">
        Retailer statements and reminders
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FeatureCard title="Statements and reminders">
          Send a retailer their statement or a payment reminder on WhatsApp or SMS.
        </FeatureCard>
        <FeatureCard title="UPI request">
          Share a UPI link and QR for a payment. You record that it was received. Bolcash does not
          confirm it with the bank.
        </FeatureCard>
        <FeatureCard title="Payment score">
          A simple score of how a retailer usually pays, with the reasons. It is not a credit bureau
          score.
        </FeatureCard>
      </div>

      <h2 id="reports" className="mt-10 text-2xl font-bold">
        For every business
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FeatureCard title="Income and expenses">
          Record the money coming in and going out.
        </FeatureCard>
        <FeatureCard title="Customer records">Manage the records of your customers.</FeatureCard>
        <FeatureCard title="Receipt scanning">
          Scan a receipt and review what BolCash reads from it.
        </FeatureCard>
        <FeatureCard title="Recurring expenses">Note the expenses that repeat.</FeatureCard>
        <FeatureCard title="Daily summary and reports">
          A summary of the day, and your records as reports.
        </FeatureCard>
        <FeatureCard title="Team roles">
          Owner, accountant and staff each see and do only what their role allows.
        </FeatureCard>
      </div>

      <DownloadCTA slug="features" title="BolCash features" />
    </>
  );
}
