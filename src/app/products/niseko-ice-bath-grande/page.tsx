import type { Metadata } from "next";
import { NisekoPage } from "@/components/product/NisekoPage";

export const metadata: Metadata = {
  title: "Niseko Ice Bath – Grande",
  description: "The largest Niseko, built for elite recovery spaces and team training. Canadian red cedar and 316 steel.",
};

export default function Page() {
  return <NisekoPage size="grande" />;
}
