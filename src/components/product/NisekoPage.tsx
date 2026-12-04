import { GlowBenefits } from "../glow/GlowBenefits";
import { CampaignBar } from "./CampaignBar";
import { CompareSizesModal } from "./CompareSizesModal";
import { EveryDetail } from "./EveryDetail";
import { Faq } from "./Faq";
import { FounderStory } from "./FounderStory";
import { Header } from "./Header";
import { ProductProvider } from "./ProductContext";
import { ProductHero } from "./ProductHero";
import { ATHLETE_REVIEWS, Reviews } from "./Reviews";
import { StickyBar } from "./StickyBar";
import { TheScience } from "./TheScience";
import { TrustBar } from "./TrustBar";
import { UgcVideos } from "./UgcVideos";
import type { SizeId } from "./data";

/** A Niseko size's own page. Every size shares the page; the size sets the price, specs and photos. */
export function NisekoPage({ size }: { size: SizeId }) {
  return (
    <ProductProvider size={size}>
      <CampaignBar />
      <Header />
      <StickyBar />
      <main>
        <ProductHero size={size} />
        <TrustBar />
        <UgcVideos />
        <EveryDetail />
        <TheScience />
        {/* The Glow+ benefit cards, copied across as the client asked; ice bath copy and photos to come. */}
        <GlowBenefits heading="Recovery Benefits" />
        {/* One row of reviews, as on the PureLight. */}
        <Reviews rows={ATHLETE_REVIEWS} />
        <FounderStory />
        <Faq />
      </main>
      <CompareSizesModal />
    </ProductProvider>
  );
}
