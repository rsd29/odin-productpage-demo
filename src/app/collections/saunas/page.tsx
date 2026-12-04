import type { Metadata } from "next";
import { SaunaCollectionGrid } from "@/components/collection/Collection";
import { CollectionPage } from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "Saunas",
  description:
    "Every ODIN sauna: the Glow+ indoor infrared sauna in 1P and 2P, and the PureLight cedar sauna in 2P and 3P with traditional, infrared or DualCore heat.",
};

export default function Page() {
  return (
    <CollectionPage
      title="Saunas"
      tagline="Heat that helps you recover."
      banner={{ src: "/images/sauna-interior.webp", position: "75% 2%" }}
      heading="Choose Your Sauna"
      intro="Traditional, infrared or DualCore heat, indoors or out: the Glow+ in Canadian Hemlock with red light therapy built in, or the PureLight cedar cabin."
      product="their sauna"
    >
      <SaunaCollectionGrid />
    </CollectionPage>
  );
}
