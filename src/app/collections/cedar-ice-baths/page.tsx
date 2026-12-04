import type { Metadata } from "next";
import { NisekoCollectionGrid } from "@/components/collection/Collection";
import { CollectionPage } from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "Cedar Ice Baths",
  description:
    "The Niseko Ice Bath in Solo, Lux and Grande. Canadian red cedar and marine-grade 316 steel, in red cedar or black, with your choice of chiller.",
};

export default function Page() {
  return (
    <CollectionPage
      title="Cedar Ice Baths"
      tagline="Cold on demand, down to 3°C. In Canadian red cedar or black."
      banner={{ src: "/images/about/finishes.webp", position: "50% 45%" }}
      heading="Choose Your Niseko"
      intro="Three sizes, two finishes, one standard of build: Canadian red cedar and marine-grade 316 steel, with your choice of chiller or the tub on its own."
      product="the Niseko"
    >
      <NisekoCollectionGrid />
    </CollectionPage>
  );
}
