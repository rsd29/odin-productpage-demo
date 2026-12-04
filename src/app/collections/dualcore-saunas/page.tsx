import type { Metadata } from "next";
import { SaunaCollectionGrid } from "@/components/collection/Collection";
import { CollectionPage } from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "DualCore Saunas",
  description: "The PureLight outdoor sauna with DualCore heat, infrared panels plus a traditional sauna stove, in 2P and 3P sizes.",
};

export default function Page() {
  return (
    <CollectionPage
      title="DualCore Saunas"
      tagline="Infrared and traditional heat, in one cabin."
      banner={{ src: "/products/purelight/4.webp", position: "55% 35%" }}
      heading="Choose Your DualCore Sauna"
      intro="The PureLight cedar cabin with infrared panels plus a traditional sauna stove, so you can choose your heat each session."
      product="their sauna"
    >
      <SaunaCollectionGrid heat="dualcore" />
    </CollectionPage>
  );
}
