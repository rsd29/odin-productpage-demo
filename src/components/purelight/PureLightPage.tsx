import { CampaignBar } from "../product/CampaignBar";
import { GlowBenefits } from "../glow/GlowBenefits";
import { Faq } from "../product/Faq";
import { FounderStory } from "../product/FounderStory";
import { Header } from "../product/Header";
import { Reviews } from "../product/Reviews";
import { TheScience } from "../product/TheScience";
import { TrustBar } from "../product/TrustBar";
import { UgcVideos } from "../product/UgcVideos";
import { FAQS, REVIEWS, WHY_TILES } from "./content";
import { PureLightCompare, PureLightDetails } from "./details";
import { PureLightStickyBar } from "./PureLightBuyBox";
import { PureLightProvider } from "./PureLightContext";
import { PureLightHero } from "./PureLightHero";
import type { SizeId } from "./data";

/** A PureLight size's own page: same sections, in the same order, as the Niseko pages. */
export function PureLightPage({ size }: { size: SizeId }) {
  return (
    <PureLightProvider size={size}>
      <CampaignBar />
      <Header />
      <PureLightStickyBar />
      <main>
        <PureLightHero size={size} />
        <TrustBar />
        <UgcVideos product="PureLight" />
        <PureLightDetails />
        <TheScience
          heading={
            <>
              Why Choose the <span className="max-lg:block">PureLight Sauna</span>
            </>
          }
          intro="Premium certified cedar, precision infrared heat and personalised control, for a sauna ritual that feels considered in every detail."
          tiles={WHY_TILES}
        />
        {/* The Glow+ benefit cards and photos for now, until the PureLight has its own. */}
        <GlowBenefits heading="Sauna Benefits" />
        <Reviews rows={REVIEWS} subtitle="What our sauna customers say." label="Customer reviews" />
        <FounderStory />
        <Faq
          title="PureLight Sauna FAQs"
          intro="Everything you need to know before your first session."
          questions={FAQS}
          download={{
            label: "Download the user manual (PDF)",
            href: "https://cdn.shopify.com/s/files/1/0657/1160/3884/files/PureLight_Sauna_User_Manual-compressed.pdf?v=1792157662",
          }}
        />
      </main>
      <PureLightCompare />
    </PureLightProvider>
  );
}
