import type { Metadata } from "next";
import { AccessoryCollectionGrid } from "@/components/collection/Collection";
import { CollectionPage } from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "Accessories",
  description: "Filters and parts for your ODIN: the 20-micron ice bath chiller filter and the Niseko 1HP chiller.",
};

export default function Page() {
  return (
    <CollectionPage
      title="Accessories"
      tagline="Keep your ODIN running at its best."
      banner={{ src: "/products/niseko/2.webp", position: "50% 50%" }}
      heading="Filters and Accessories"
      intro="Replacement filters and parts for your ODIN, delivered with the same care as the ice baths and saunas."
      product="their ODIN"
    >
      <AccessoryCollectionGrid />
    </CollectionPage>
  );
}
