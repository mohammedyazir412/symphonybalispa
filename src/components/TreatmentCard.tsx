import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/images";
import type { Treatment } from "@/data/treatments";
import { getTreatmentPrices } from "@/data/pricing";
import PriceOptions from "@/components/PriceOptions";
import { cn } from "@/lib/utils";
import { IconClock, IconArrowRight } from "@/components/icons";

export default function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const prices = getTreatmentPrices(treatment.slug);

  return (
    <article className="group relative flex h-full flex-col bg-ivory">
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden">
        <Image
          src={img[treatment.image]}
          alt={treatment.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
          className="object-cover grayscale transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col border border-t-0 border-ink/10 p-6">
        <h3 className="font-display text-xl font-bold text-ink transition-colors group-hover:text-gold">
          {/* Stretched link: the whole card opens the treatment, price boxes sit above it. */}
          <Link
            href={`/treatments/${treatment.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {treatment.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/60">
          {treatment.shortDescription}
        </p>
        {prices.length > 0 && (
          <div className="mt-auto pt-5">
            <PriceOptions
              slug={treatment.slug}
              name={treatment.name}
              options={prices}
            />
          </div>
        )}
        <div
          className={cn(
            "flex items-center justify-between border-t border-ink/10 pt-4",
            prices.length > 0 ? "mt-5" : "mt-auto",
          )}
        >
          {prices.length === 0 && (
            <span className="flex items-center gap-1.5 text-[0.72rem] tracking-[0.08em] text-ink/50">
              <IconClock className="h-3.5 w-3.5" />
              {treatment.duration}
            </span>
          )}
          <span className="ml-auto flex items-center gap-1.5 text-[0.72rem] font-semibold tracking-[0.1em] text-gold">
            VIEW
            <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
