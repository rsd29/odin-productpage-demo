import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About us",
  description:
    "ODIN Ice Baths has a new owner: Michael Clark, of Masseuse Health Co and Masseuse Massage Chairs. Read about the new beginning for ODIN, and the help on offer to customers of the previous business.",
  // Kept out of search results while it's in review; drop this when it replaces /about at launch.
  robots: { index: false, follow: false },
};

// The launch About Us page: the new ownership story. The post-launch version stays at /about.
export default function Page() {
  return <AboutPage version="launch" />;
}
