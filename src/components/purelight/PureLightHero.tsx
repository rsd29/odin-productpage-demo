import { Container } from "../ui/Container";
import { type SizeId } from "./data";
import { PureLightBreadcrumb, PureLightBuyBox, PureLightGallery } from "./PureLightBuyBox";

export function PureLightHero({ size }: { size: SizeId }) {
  return (
    <section className="bg-odin-cream pb-16 pt-6 max-lg:pb-10 max-lg:pt-4">
      <Container className="flex flex-col gap-5 max-lg:gap-4">
        <PureLightBreadcrumb size={size} />
        <div className="flex items-start gap-16 max-xl:gap-10 max-lg:flex-col max-lg:items-stretch max-lg:gap-8">
          <PureLightGallery />
          <PureLightBuyBox />
        </div>
      </Container>
    </section>
  );
}
