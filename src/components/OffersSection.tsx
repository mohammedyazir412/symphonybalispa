import Link from "next/link";
import { combos, formatPrice, memberships } from "@/data/pricing";
import Divider from "@/components/Divider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { IconArrowRight, IconClock } from "@/components/icons";
import { cn } from "@/lib/utils";

function OfferPrice({
  actual,
  offer,
  tone = "dark",
}: {
  actual: number;
  offer: number;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className="sr-only">Offer price</span>
        <span
          className={cn(
            "text-[1.9rem] leading-tight",
            light ? "text-champagne" : "text-ink",
          )}
        >
          {formatPrice(offer)}
        </span>
        <span className="sr-only">Actual price</span>
        <s className={light ? "text-ivory/60" : "text-ink/60"}>
          {formatPrice(actual)}
        </s>
      </p>
      <p
        className={cn(
          "mt-1 text-[0.85rem]",
          light ? "text-ivory/75" : "text-ink/70",
        )}
      >
        You save {formatPrice(actual - offer)}
      </p>
    </div>
  );
}

export default function OffersSection() {
  return (
    <section id="offers" className="scroll-mt-24 bg-ivory py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal>
          <Divider className="mb-6" />
          <SectionHeading
            heading="Exclusive Member Benefits"
            description="Visit often and pay less for every service. Choose the membership that suits your routine."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {memberships.map((m, i) => (
            <Reveal key={m.id} delay={i * 90} className="h-full">
              <article className="flex h-full flex-col bg-charcoal p-7 text-ivory sm:p-8">
                <h3 className="text-balance text-[1.7rem] leading-tight">
                  {m.name}
                </h3>
                <dl className="mb-7 mt-6 grid grid-cols-2 border-y border-ivory/15 py-4">
                  <div>
                    <dt className="text-[0.8rem] text-ivory/65">Services</dt>
                    <dd className="mt-0.5 text-lg">{m.services}</dd>
                  </div>
                  <div className="border-l border-ivory/15 pl-5">
                    <dt className="text-[0.8rem] text-ivory/65">Validity</dt>
                    <dd className="mt-0.5 text-lg">{m.validity}</dd>
                  </div>
                </dl>
                <div className="mt-auto">
                  <OfferPrice
                    actual={m.actualPrice}
                    offer={m.offerPrice}
                    tone="light"
                  />
                  <Link
                    href={`/book?treatment=${m.id}#request`}
                    aria-label={`Enquire about ${m.name}`}
                    className="mt-7 flex items-center justify-center gap-2 bg-gold px-6 py-3.5 text-[0.75rem] font-semibold tracking-[0.14em] text-charcoal transition-colors hover:bg-champagne"
                  >
                    JOIN NOW
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 sm:mt-24">
          <Divider className="mb-6" />
          <SectionHeading
            heading="Special Combos"
            description="Our favourite treatments paired into one visit, for yourself or for two."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {combos.map((c, i) => (
            <Reveal
              key={c.id}
              delay={(i % 3) * 90}
              className={cn(
                "h-full",
                c.forCouples ? "lg:col-span-3" : "lg:col-span-2",
              )}
            >
              <article className="flex h-full flex-col border border-ink/15 bg-cream p-7 sm:p-8">
                <h3 className="text-balance text-2xl font-semibold leading-tight text-ink">
                  {c.name}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-[0.9rem] text-ink/70">
                  <IconClock className="h-4 w-4 text-gold" />
                  {c.items.reduce((sum, item) => sum + item.minutes, 0)} minutes
                  in total
                </p>
                <ul className="mb-7 mt-5 divide-y divide-ink/10 border-y border-ink/10">
                  {c.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex justify-between gap-5 py-3 text-[0.95rem] leading-snug text-ink/80"
                    >
                      <span>{item.name}</span>
                      <span className="shrink-0 text-ink">
                        {item.minutes} min
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <OfferPrice actual={c.actualPrice} offer={c.offerPrice} />
                  <Link
                    href={`/book?treatment=${c.id}#request`}
                    aria-label={`Book ${c.name}`}
                    className="mt-7 flex items-center justify-center gap-2 bg-ink px-6 py-3.5 text-[0.75rem] font-semibold tracking-[0.14em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
                  >
                    BOOK
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
