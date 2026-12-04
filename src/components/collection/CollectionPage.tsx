import type { ReactNode } from "react";
import { CampaignBar } from "../product/CampaignBar";
import { Header } from "../product/Header";
import { UgcVideos } from "../product/UgcVideos";
import { Container } from "../ui/Container";
import { PhotoBanner } from "../ui/PhotoBanner";
import { UspIcon, type UspIconName } from "../ui/UspIcon";

// Collection layout, after getvitalplus.com/collections/our-sauna-range: a short photo banner with the title
// over it, a centred heading over the product grid, the USPs, then customer videos.

const USPS: { icon: UspIconName; title: string; body: string }[] = [
  { icon: "delivery", title: "Free metro delivery", body: "Fast delivery, Australia-wide" },
  { icon: "warranty", title: "2-year warranty", body: "Extendable to 5 years" },
  { icon: "concierge", title: "Lifetime concierge", body: "Real people, for as long as you own it" },
];

/** Three USPs with icons, split by hairlines (collections and accessory pages). Stays three across on phones, with tighter type. */
export function UspStrip() {
  return (
    <section aria-label="Why buy from ODIN" className="border-y border-line bg-warm-off-white">
      <Container className="flex items-stretch justify-around py-8 max-lg:px-2 max-lg:py-5">
        {USPS.map((u, i) => (
          <div key={u.icon} className="contents">
            {i > 0 && <div aria-hidden className="w-px shrink-0 bg-line" />}
            <div className="flex min-w-0 flex-1 items-center justify-center gap-4 px-4 text-left max-lg:flex-col max-lg:gap-2 max-lg:px-1 max-lg:text-center">
              <span className="shrink-0 text-odin-grey">
                <UspIcon name={u.icon} size={34} />
              </span>
              <span className="flex min-w-0 flex-col gap-[2px]">
                <span className="text-h5 text-odin-grey max-lg:text-[13px] max-lg:leading-[1.3]">{u.title}</span>
                <span className="text-body text-muted max-lg:text-[12px] max-lg:leading-[1.35]">{u.body}</span>
              </span>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}

export function CollectionPage({
  title,
  tagline,
  banner,
  heading,
  intro,
  product,
  children,
}: {
  title: string;
  /** One line under the title on the banner. */
  tagline: string;
  banner: { src: string; position?: string };
  /** Centred heading over the grid. */
  heading: string;
  intro: string;
  /** Named in the videos' intro, e.g. "the Niseko". */
  product: string;
  children: ReactNode;
}) {
  return (
    <>
      <CampaignBar />
      <Header />
      <main>
        <PhotoBanner title={title} tagline={tagline} image={banner} />

        <section className="bg-white pb-20 pt-14 max-lg:pb-14 max-lg:pt-10">
          <Container className="flex flex-col gap-10 max-lg:gap-6">
            <div className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
              <h2 className="text-h2 text-odin-grey">{heading}</h2>
              <p className="text-body text-muted">{intro}</p>
            </div>
            {children}
          </Container>
        </section>

        <UspStrip />

        {/* Near-black, so it reads as its own section above the grey footer. */}
        <UgcVideos product={product} background="bg-ink" heading="Why They Chose ODIN" />
      </main>
    </>
  );
}
