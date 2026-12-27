import { Icon } from "./Icon";
/** Link tile to a business-type page, e.g. "Kirana store". */
export function BusinessTile({
  name,
  href,
  blurb,
}: {
  name: string;
  href: string;
  blurb?: string;
}) {
  return (
    <a
      href={href}
      className="group block min-h-11 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-primary hover:bg-surface-2"
    >
      <span className="flex items-center justify-between gap-4 font-bold text-ink group-hover:text-primary">
        {name}
        <span className="text-primary">
          <Icon name="arrow" size={18} />
        </span>
      </span>
      {blurb && <span className="mt-2 block text-sm text-muted">{blurb}</span>}
    </a>
  );
}
