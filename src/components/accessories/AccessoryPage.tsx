import { UspStrip } from "../collection/CollectionPage";
import { Breadcrumb } from "../product/Breadcrumb";
import { BuyBarProvider } from "../product/BuyBarContext";
import { CampaignBar } from "../product/CampaignBar";
import { Header } from "../product/Header";
import { UgcVideos } from "../product/UgcVideos";
import { ACCESSORIES_COLLECTION } from "../product/routes";
import { Container } from "../ui/Container";
import { AccessoryHero } from "./AccessoryBuyBox";
import { ACCESSORIES, type AccessoryId } from "./data";

/**
 * An accessory's page, kept short: the gallery and buy box, the USPs, then customer videos. No founder story
 * or the big product sections.
 */
export function AccessoryPage({ id }: { id: AccessoryId }) {
  const a = ACCESSORIES[id];
  return (
    <BuyBarProvider>
      <CampaignBar />
      <Header />
      <main>
        <section className="bg-odin-cream pb-16 pt-6 max-lg:pb-10 max-lg:pt-4">
          <Container className="flex flex-col gap-5 max-lg:gap-4">
            <Breadcrumb category={{ label: "Accessories", href: ACCESSORIES_COLLECTION }} current={a.name} />
            <AccessoryHero accessory={a} />
          </Container>
        </section>
        <UspStrip />
        <UgcVideos product="their ODIN" background="bg-ink" heading="Why They Chose ODIN" />
      </main>
    </BuyBarProvider>
  );
}
