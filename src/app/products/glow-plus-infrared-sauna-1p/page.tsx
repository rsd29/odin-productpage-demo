import type { Metadata } from "next";
import { GlowPage } from "@/components/glow/GlowPage";

export const metadata: Metadata = {
  title: "Glow+ Infrared Sauna – 1P",
  description: "The Glow+ indoor infrared sauna in Canadian Hemlock with a black finish: full-spectrum infrared heat from 30°C to 70°C, with red light therapy built in.",
};

export default function Page() {
  return <GlowPage size="1p" />;
}
