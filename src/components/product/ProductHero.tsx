import { Container } from "../ui/Container";
import { Breadcrumb } from "./Breadcrumb";
import { BuyBox } from "./BuyBox";
import { SIZES, type SizeId } from "./data";
import { NisekoGallery } from "./Gallery";
import { NISEKO_COLLECTION } from "./routes";

export function ProductHero({ size }: { size: SizeId }) {
  return (
    <section className="bg-odin-cream pb-16 pt-6 max-lg:pb-10 max-lg:pt-4">
      <Container className="flex flex-col gap-5 max-lg:gap-4">
        <Breadcrumb category={{ label: "Cedar Ice Baths", href: NISEKO_COLLECTION }} current={`Niseko ${SIZES[size].name}`} />
        <div className="flex items-start gap-16 max-xl:gap-10 max-lg:flex-col max-lg:items-stretch max-lg:gap-8">
          <NisekoGallery />
          <BuyBox />
        </div>
      </Container>
    </section>
  );
}
