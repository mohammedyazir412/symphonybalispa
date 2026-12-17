import Image from "next/image";
import Divider from "@/components/Divider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { IconInstagram } from "@/components/icons";
import { site } from "@/data/site";
import { getInstagramStats } from "@/lib/instagram";

// Instagram's own profile embed: always shows the latest 6 posts, no API key.
// Its built-in profile header can't be styled (cross-origin), so it is cropped
// off the top and replaced with our own. That header is 147px tall in frames up
// to 480px wide and 158px above that; if Instagram changes it, adjust the two
// negative margins below. Under it sit two rows of square tiles, each a third
// of the width, which gives the height of the visible window.
// www.instagram.com must stay allowed in frame-src in public/.htaccess.
export default async function InstagramFeed() {
  const { followers, posts } = await getInstagramStats();
  const stats = [
    { label: "Followers", value: followers },
    { label: "Posts", value: posts },
  ];

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-col items-center">
          <Divider className="mb-6" />
          <SectionHeading
            align="center"
            eyebrow="Latest Moments"
            heading="Follow Us on Instagram"
          />
        </Reveal>

        <div className="@container mx-auto mt-12 max-w-3xl border border-gold/25 bg-charcoal">
          {/* Phones: name, counts and button stacked. md and up: one row. */}
          <div className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:gap-5 md:px-6 md:py-6">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/60 sm:h-16 sm:w-16">
                <span className="relative h-10 w-10 sm:h-11 sm:w-11">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </span>
              </span>
              <div className="min-w-0">
                <p className="whitespace-nowrap font-display text-xl leading-tight text-ivory min-[360px]:text-2xl">
                  {site.name}
                </p>
                <p className="mt-0.5 truncate text-sm text-champagne">
                  @symphonybalispa
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-gold/20 border-y border-gold/20 py-3 text-center md:border-y-0 md:py-0">
              {stats.map(({ label, value }) => (
                <p key={label} className="px-4">
                  <span className="block font-display text-2xl leading-tight text-champagne lining-nums">
                    {value.toLocaleString("en-IN")}
                  </span>
                  <span className="block text-xs tracking-[0.08em] text-ivory/70">
                    {label}
                  </span>
                </p>
              ))}
            </div>

            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Symphony Bali Spa on Instagram"
              className="flex shrink-0 items-center justify-center gap-2 bg-gold px-6 py-3.5 text-[0.75rem] font-semibold tracking-[0.14em] text-charcoal transition-colors hover:bg-champagne"
            >
              <IconInstagram className="h-4 w-4" />
              FOLLOW
            </a>
          </div>

          <div className="h-[calc(66.666cqw-1px)] overflow-hidden">
            <iframe
              src={`${site.social.instagram}/embed/`}
              title="Latest Instagram posts from Symphony Bali Spa"
              loading="lazy"
              scrolling="no"
              className="-mt-[147px] block h-[calc(66.666cqw+170px)] w-full @min-[481px]:-mt-[158px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
