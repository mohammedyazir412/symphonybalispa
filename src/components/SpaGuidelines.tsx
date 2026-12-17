import { spaGuidelines } from "@/data/guidelines";
import Divider from "@/components/Divider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function SpaGuidelines() {
  return (
    <section id="guidelines" className="scroll-mt-24 bg-cream py-20 sm:py-28">
      <div className="container-luxe grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal>
          <Divider className="mb-6" />
          <SectionHeading heading="Your Spa Experience & Guidelines" />
        </Reveal>
        <Reveal delay={100}>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {spaGuidelines.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 py-5 text-[1.0625rem] leading-relaxed text-ink/80"
              >
                <span
                  aria-hidden="true"
                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
