import { inr } from "@/lib/format";
import { collection } from "./BeatTour";
import { Icon } from "./Icon";

/** The same sample bill and totals as the walkthrough, rendered as text. */
export function CollectionPreview() {
  return (
    <figure className="w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-(--shadow) lg:ml-auto lg:max-w-lg">
      <figcaption className="bg-ledger p-5 text-on-ledger sm:p-8">
        <div className="flex items-center justify-between gap-2 text-sm font-semibold">
          <span className="flex items-center gap-2">
            <Icon name="store" size={18} /> Market Road beat
          </span>
          <span className="rounded-full border border-current/40 px-3 py-1 text-xs">Preview</span>
        </div>
        <div className="mt-6 text-sm opacity-85">Today’s collections</div>
        <strong className="block text-4xl font-bold tracking-tight sm:text-5xl">
          {inr(collection.total)}
        </strong>
        <div className="mb-3 mt-5 flex h-2 gap-1" aria-hidden="true">
          <span className="rounded-l-full bg-gold" style={{ flex: collection.cash }} />
          <span className="rounded-r-full bg-mint" style={{ flex: collection.upi }} />
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-base">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-gold" /> Cash <b>{inr(collection.cash)}</b>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-mint" /> UPI <b>{inr(collection.upi)}</b>
          </span>
        </div>
      </figcaption>
      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="tracking-tight sm:text-lg">Meena Stores</strong>
          <span className="inline-flex items-center gap-1 rounded-full bg-positive-soft px-2 py-1 text-xs font-semibold text-positive">
            <Icon name="check" size={14} /> Part paid
          </span>
        </div>
        <dl className="mt-4 space-y-2 text-sm tabular-nums sm:text-base">
          <div className="flex justify-between">
            <dt className="text-muted">Bill amount</dt>
            <dd className="font-semibold">{inr(collection.bill)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Received by UPI</dt>
            <dd className="font-semibold text-positive">{inr(collection.payment)}</dd>
          </div>
          <div className="flex justify-between border-t border-dashed border-line pt-3 font-bold">
            <dt>Due Friday</dt>
            <dd className="text-primary">{inr(collection.due)}</dd>
          </div>
        </dl>
      </div>
    </figure>
  );
}
