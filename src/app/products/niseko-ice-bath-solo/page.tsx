import type { Metadata } from "next";
import { NisekoPage } from "@/components/product/NisekoPage";

export const metadata: Metadata = {
  title: "Niseko Ice Bath – Solo",
  description: "The compact Niseko: Canadian red cedar and 316 steel, sized for one. Choose your chiller, or the tub on its own.",
};

export default function Page() {
  return <NisekoPage size="solo" />;
}
