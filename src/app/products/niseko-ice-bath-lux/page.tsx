import type { Metadata } from "next";
import { NisekoPage } from "@/components/product/NisekoPage";

export const metadata: Metadata = {
  title: "Niseko Ice Bath – Lux",
  description: "The Niseko with extra room, for larger home gyms and recovery spaces. Canadian red cedar and 316 steel.",
};

export default function Page() {
  return <NisekoPage size="lux" />;
}
