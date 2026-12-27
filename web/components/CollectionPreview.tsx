import Image from "next/image";
import { inr } from "@/lib/format";
import { collection } from "./BeatTour";
import { Icon } from "./Icon";

export function CollectionPreview() {
  return (
    <figure className="collection-preview">
      <Image
        src="/distributor.webp"
        alt="Distributor checking his phone in a stocked grocery shop"
        width={1080}
        height={1080}
        priority
        className="absolute inset-0 h-full w-full rounded-[inherit] object-cover object-[50%_8%]"
      />
      <svg
        className="absolute -right-[5%] -top-[7%] w-[14%] text-saffron"
        viewBox="0 0 80 80"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      >
        <path d="M12 28 18 6M35 39l20-21M49 61l24-5" />
      </svg>
      <div className="receipt-note absolute flex items-center gap-2 rounded-full bg-surface py-2 pl-2 pr-4 font-semibold shadow-(--shadow)">
        <span className="rounded-full bg-positive-soft p-1 text-positive">
          <Icon name="check" size={18} />
        </span>
        Payment recorded
      </div>
      <figcaption className="summary-slip absolute rounded-lg bg-surface shadow-(--shadow)">
        <div className="flex items-center justify-between gap-3 font-medium text-muted">
          Today’s collections
          <span className="rounded-sm bg-surface-2 px-2 py-0.5 text-[0.85em] text-primary">
            Preview
          </span>
        </div>
        <div className="my-1 flex items-center justify-between gap-3">
          <strong className="text-[2em] leading-snug tracking-tight">
            {inr(collection.total)}
          </strong>
          <svg viewBox="0 0 90 36" className="w-[36%] text-saffron" aria-hidden="true">
            <defs>
              <linearGradient id="rise" x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".35" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path fill="url(#rise)" d="M2 29 14 22 25 26 41 14 54 20 65 11 74 14 88 3V36H2Z" />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              d="M2 29 14 22 25 26 41 14 54 20 65 11 74 14 88 3"
            />
          </svg>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-line pt-2 text-muted">
          <span>
            Cash <b className="text-ink">{inr(collection.cash)}</b>
          </span>
          <span>
            UPI <b className="text-ink">{inr(collection.upi)}</b>
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
