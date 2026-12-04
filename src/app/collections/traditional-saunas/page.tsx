import type { Metadata } from "next";
import { SaunaCollectionGrid } from "@/components/collection/Collection";
import { CollectionPage } from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "Traditional Saunas",
  description: "The PureLight outdoor sauna with a traditional sauna stove, in 2P and 3P sizes, in Canadian red cedar or black.",
};

export default function Page() {
  return (
    <CollectionPage
      title="Traditional Saunas"
      tagline="Classic heat and steam."
      banner={{ src: "/products/purelight/15.webp", position: "50% 40%" }}
      heading="Choose Your Traditional Sauna"
      intro="The PureLight cedar cabin with a sauna stove and stones, for classic heat and steam."
      product="their sauna"
    >
      <SaunaCollectionGrid heat="traditional" />
    </CollectionPage>
  );
}
