import Link from "next/link";
import { Fragment } from "react";
import { inr } from "@/lib/format";
import { Icon } from "./Icon";

const bill = 8500;
const payment = 6000;
const due = bill - payment;
const cash = 18500;
const upi = 24000 + payment;
export const collection = { cash, upi, total: cash + upi, bill, payment, due };

const steps = [
  {
    name: "Beat ledger",
    title: "Start with the right shop",
    description:
      "Open the Market Road beat and check what Meena Stores owes before making a new sale. Each salesperson sees only their assigned beats.",
    heading: "Market Road",
    rows: [
      ["Meena Stores", inr(0)],
      ["Anil Traders", inr(3200)],
      ["City Mart", inr(1200)],
    ],
    summary: "Opening dues",
    value: inr(4400),
  },
  {
    name: "Credit billing",
    title: "Add a bill to the retailer’s khata",
    description:
      "Meena Stores buys tea and biscuits on credit. Make an itemised bill and add the full amount to the shop’s balance.",
    heading: "Meena Stores",
    rows: [
      ["Opening balance", inr(0)],
      ["Tea", inr(5000)],
      ["Biscuits", inr(3500)],
    ],
    summary: "Bill total",
    value: inr(bill),
  },
  {
    name: "Collections",
    title: "Keep the unpaid amount in sight",
    description:
      "Meena Stores pays part of the bill by UPI. Check the reference, record the payment against this bill and note when the shop promises to pay the rest.",
    heading: "Meena Stores",
    rows: [
      ["Bill total", inr(bill)],
      ["Received by UPI", inr(payment)],
      ["Promised by", "Friday"],
    ],
    summary: "Still due",
    value: inr(due),
  },
  {
    name: "Daily close",
    title: "Check the day’s collections",
    description:
      "Add the payment from Meena Stores to the rest of the beat. Match the cash in hand and the UPI records. The unpaid balance stays in the shop’s khata for Friday.",
    heading: "Market Road",
    rows: [
      ["Cash collected", inr(cash)],
      ["UPI from other shops", inr(upi - payment)],
      ["UPI from Meena Stores", inr(payment)],
    ],
    summary: "Total collected",
    value: inr(collection.total),
  },
] as const;

/** Native radios keep the whole walkthrough usable in a static export without JS. */
export function BeatTour() {
  return (
    <section id="workflow" className="py-14 lg:py-24">
      <div className="text-center">
        <p className="eyebrow">How it works</p>
        <h2 className="section-title">From the first bill to daily close</h2>
      </div>
      <fieldset className="tour mt-8 grid min-w-0 grid-cols-2 gap-2 md:grid-cols-4">
        <legend className="sr-only">Explore a sample beat</legend>
        {steps.map((step, i) => (
          <Fragment key={step.name}>
            <label className="tour-option">
              <input
                className="sr-only"
                type="radio"
                name="beat-step"
                defaultChecked={i === 0}
                aria-controls={`step-${i}`}
              />
              <span aria-hidden="true">0{i + 1}</span>
              {step.name}
            </label>
            <div
              id={`step-${i}`}
              className="tour-panel col-span-full mt-2 items-center gap-6 rounded-3xl bg-surface-2 p-5 md:grid-cols-2 md:gap-12 md:p-10 lg:px-20 lg:py-14"
            >
              <div>
                <h3 className="text-2xl font-bold tracking-tight lg:text-3xl">{step.title}</h3>
                <p className="mt-3 text-muted lg:text-lg">{step.description}</p>
                <Link
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
                  href="/features/"
                >
                  Explore all features <Icon name="arrow" size={17} />
                </Link>
              </div>
              <div className="rounded-lg bg-surface p-4 shadow-(--shadow) sm:p-7">
                <div className="flex flex-wrap items-center gap-2 border-b border-line pb-4 font-bold">
                  <Icon name="store" /> {step.heading}
                  <span className="ml-auto text-xs font-medium text-muted">Sample preview</span>
                </div>
                <dl className="mt-4 space-y-3 text-sm tabular-nums sm:text-base">
                  {step.rows.map(([item, value]) => (
                    <div className="flex justify-between gap-2" key={item}>
                      <dt className="text-muted">{item}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-2 border-t border-line pt-4 font-bold text-positive">
                    <dt>{step.summary}</dt>
                    <dd>{step.value}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Fragment>
        ))}
      </fieldset>
    </section>
  );
}
