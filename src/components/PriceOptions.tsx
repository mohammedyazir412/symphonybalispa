import Link from "next/link";
import { formatPrice, getOptionId, type PriceOption } from "@/data/pricing";

/** Duration + price boxes; each opens the booking form with it preselected. */
export default function PriceOptions({
  slug,
  name,
  options,
}: {
  slug: string;
  name: string;
  options: PriceOption[];
}) {
  return (
    <ul className="flex divide-x divide-ink/10 border border-ink/10 bg-cream/60 text-center">
      {options.map((o) => (
        <li key={getOptionId(o)} className="flex flex-1">
          <Link
            href={`/book?treatment=${slug}&option=${getOptionId(o)}#request`}
            aria-label={`Book ${name}, ${o.label ? `${o.label}, ` : ""}${o.minutes} minutes, ${formatPrice(o.price)}`}
            className="relative z-10 block w-full px-1 py-3 text-ink transition-colors hover:bg-gold hover:text-charcoal"
          >
            <span className="block text-[0.75rem] opacity-75">
              {o.label && `${o.label}, `}
              {o.minutes} min
            </span>
            <span className="mt-0.5 block text-[1.05rem] font-medium">
              {formatPrice(o.price)}
            </span>
            {o.note && (
              <span className="block text-[0.7rem] opacity-75">{o.note}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
