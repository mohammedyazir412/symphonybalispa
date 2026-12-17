import Image from "next/image";
import { img, type ImageKey } from "@/lib/images";
import { amenities, type AmenityIcon } from "@/data/amenities";
import SectionHeading from "@/components/SectionHeading";
import Divider from "@/components/Divider";
import Reveal from "@/components/Reveal";
import {
  IconRoom,
  IconSteam,
  IconJacuzzi,
  IconProduct,
} from "@/components/icons";

const iconMap: Record<AmenityIcon, typeof IconRoom> = {
  room: IconRoom,
  steam: IconSteam,
  jacuzzi: IconJacuzzi,
  product: IconProduct,
};

export default function AmenitySection({
  image = "villaPlungePool",
  eyebrow = "Premium Amenities",
  heading = "Your Private Escape",
}: {
  image?: ImageKey;
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-28">
      <Image
        src={img[image]}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/85 to-charcoal" />

      <div className="container-luxe relative z-10">
        <Reveal variant="down">
          <Divider tone="light" className="mb-6" />
          <SectionHeading
            eyebrow={eyebrow}
            heading={heading}
            description="Step into a world of tranquility with thoughtful facilities designed to complement your wellness journey."
            tone="light"
          />
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity, i) => {
            const Icon = iconMap[amenity.icon];
            return (
              <Reveal as="li" key={amenity.name} delay={i * 90} variant="down">
                <div className="group flex h-full items-start gap-5 border border-gold/35 bg-espresso/70 p-6 transition-colors duration-300 hover:border-gold sm:flex-col sm:items-center sm:gap-0 sm:px-7 sm:py-10 sm:text-center">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-charcoal sm:h-20 sm:w-20">
                    <Icon className="h-8 w-8 sm:h-9 sm:w-9" />
                  </span>
                  <div>
                    <h3 className="text-balance font-display text-2xl leading-tight text-ivory sm:mt-6">
                      {amenity.name}
                    </h3>
                    <p className="mt-2 text-balance text-base leading-relaxed text-ivory/75 sm:mt-3">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
