import type { Metadata } from "next";
import { AccessoryPage } from "@/components/accessories/AccessoryPage";

export const metadata: Metadata = {
  title: "Ice Bath Chiller Filter",
  description: "A 20-micron replacement filter for the Niseko's 1HP 3°C and 2HP 0°C chillers. Single filter or a pack of 3.",
};

export default function Page() {
  return <AccessoryPage id="ice-bath-chiller-filter" />;
}
