import { CampaignBar } from "../product/CampaignBar";
import { Faq } from "../product/Faq";
import { FounderStory } from "../product/FounderStory";
import { Header } from "../product/Header";
import { TheScience } from "../product/TheScience";
import { TrustBar } from "../product/TrustBar";
import { UgcVideos } from "../product/UgcVideos";
import { FAQS, WHY_TILES } from "./content";
import { MANUAL_HREF, type SizeId } from "./data";
import { GlowCompare, GlowDetails } from "./details";
import { GlowBenefits } from "./GlowBenefits";
import { GlowStickyBar } from "./GlowBuyBox";
import { GlowProvider } from "./GlowContext";
import { GlowHero } from "./GlowHero";

/**
 * A Glow+ size's own page: the same sections as the PureLight pages, with "Infrared Sauna Benefits" in place
 * of customer reviews (there are no Glow+ reviews yet).
 */
export function GlowPage({ size }: { size: SizeId }) {
  return (
    <GlowProvider size={size}>
      <CampaignBar />
      <Header />
      <GlowStickyBar />
      <main>
        <GlowHero size={size} />
        <TrustBar />
        <UgcVideos product="Glow+" />
        <GlowDetails />
        <TheScience
          heading={
            <>
              Bring the <span className="max-lg:block">Sauna Home</span>
            </>
          }
          intro="Step into your own private sanctuary and let steady infrared heat, red light therapy and quiet cabin comfort turn any day into a full-body reset."
          tiles={WHY_TILES}
        />
        <GlowBenefits />
        <FounderStory />
        <Faq
          title="Glow+ Indoor Infrared Sauna FAQs"
          intro="Your path to peak performance starts here."
          questions={FAQS}
          download={MANUAL_HREF ? { label: "Download the user manual (PDF)", href: MANUAL_HREF } : null}
        />
      </main>
      <GlowCompare />
    </GlowProvider>
  );
}
