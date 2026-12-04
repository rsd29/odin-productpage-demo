import type { Metadata } from "next";
import { AccessoryPage } from "@/components/accessories/AccessoryPage";

export const metadata: Metadata = {
  title: "Niseko 1HP Chiller",
  description: "The Niseko's 1HP chiller on its own: cools to 3°C, heats to 35°C, with ozone filtration and app control.",
};

export default function Page() {
  return <AccessoryPage id="niseko-1hp-chiller" />;
}
