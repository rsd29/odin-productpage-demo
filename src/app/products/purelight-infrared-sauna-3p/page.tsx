import type { Metadata } from "next";
import { PureLightPage } from "@/components/purelight/PureLightPage";

export const metadata: Metadata = {
  title: "PureLight Infrared Sauna – 3P",
  description: "The PureLight outdoor sauna for up to three, in Canadian red cedar or black, with infrared, DualCore or traditional heat.",
};

export default function Page() {
  return <PureLightPage size="3p" />;
}
