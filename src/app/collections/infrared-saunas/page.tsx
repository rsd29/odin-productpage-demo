import type { Metadata } from "next";
import { SaunaCollectionGrid } from "@/components/collection/Collection";
import { CollectionPage } from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "Infrared Saunas",
  description:
    "ODIN infrared saunas: the Glow+ indoor sauna in 1P and 2P, and the PureLight outdoor sauna in 2P and 3P, with full-spectrum infrared heat.",
};

export default function Page() {
  return (
    <CollectionPage
      title="Infrared Saunas"
      tagline="Bring the sauna home."
      banner={{ src: "/products/glow/13.webp", position: "60% 40%" }}
      heading="Choose Your Infrared Sauna"
      intro="Full-spectrum infrared heat, indoors or out: the Glow+ in Canadian Hemlock with red light therapy built in, or the PureLight cedar cabin for the backyard."
      product="their sauna"
    >
      <SaunaCollectionGrid heat="infrared" />
    </CollectionPage>
  );
}
