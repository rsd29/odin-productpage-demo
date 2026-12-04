import type { Metadata } from "next";
import { BODY_UP, WHITE_TEXT } from "@/components/editorial/type";
import { CampaignBar } from "@/components/product/CampaignBar";
import { Header } from "@/components/product/Header";
import { SupportView } from "@/components/support/SupportView";

export const metadata: Metadata = {
  title: "Support",
  description: "Find ODIN product warranty, shipping and returns, privacy, terms of use and security policy information.",
};

export default function SupportPage() {
  return (
    <>
      <CampaignBar />
      <Header />
      <main data-header-theme="dark" className={`${WHITE_TEXT} ${BODY_UP} bg-ink text-odin-cream`}>
        <SupportView />
      </main>
    </>
  );
}
