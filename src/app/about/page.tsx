import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About us",
  description:
    "ODIN is an Australian-owned recovery brand bringing professional-grade saunas and ice baths into everyday homes. Meet our founder, our values and the athletes who use our gear.",
};

// The post-launch About Us page. The launch version is at /about/new.
export default function Page() {
  return <AboutPage version="post-launch" />;
}
