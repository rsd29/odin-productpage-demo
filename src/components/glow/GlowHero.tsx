import { Container } from "../ui/Container";
import { Breadcrumb } from "../product/Breadcrumb";
import { GLOW_COLLECTION } from "../product/routes";
import { SIZES, type SizeId } from "./data";
import { GlowBuyBox, GlowGallery } from "./GlowBuyBox";

export function GlowHero({ size }: { size: SizeId }) {
  return (
    <section className="bg-odin-cream pb-16 pt-6 max-lg:pb-10 max-lg:pt-4">
      <Container className="flex flex-col gap-5 max-lg:gap-4">
        <Breadcrumb category={{ label: "Infrared Saunas", href: GLOW_COLLECTION }} current={`Glow+ ${SIZES[size].name}`} />
        <div className="flex items-start gap-16 max-xl:gap-10 max-lg:flex-col max-lg:items-stretch max-lg:gap-8">
          <GlowGallery />
          <GlowBuyBox />
        </div>
      </Container>
    </section>
  );
}
