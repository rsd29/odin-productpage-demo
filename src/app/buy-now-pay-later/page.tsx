import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Answer } from "@/components/editorial/TopicBrowser";
import { BODY_UP, KEEP_MUTED, TITLE as HEADING, WHITE_TEXT } from "@/components/editorial/type";
import { CampaignBar } from "@/components/product/CampaignBar";
import { Header } from "@/components/product/Header";
import { INTRO, SECTIONS, TITLE } from "@/components/support/bnpl";
import { Container } from "@/components/ui/Container";
import { AfterpayMark } from "@/components/ui/PaymentMarks";
import { PhotoBanner } from "@/components/ui/PhotoBanner";

export const metadata: Metadata = {
  title: TITLE,
  description: "Pay for your ODIN over time with Afterpay or humm.",
};

const LOGOS: Record<string, ReactNode> = {
  afterpay: <AfterpayMark tone="muted-on-dark" height={24} />,
  humm: <Image src="/brand/humm.svg" alt="" width={112} height={24} className="h-6 w-auto" />,
};

// Styled as the FAQs and Support: the short photo banner, then hairline sections on near-black.
export default function BuyNowPayLaterPage() {
  return (
    <>
      <CampaignBar />
      <Header />
      <main data-header-theme="dark" className={`${WHITE_TEXT} ${BODY_UP} bg-ink text-odin-cream`}>
        <PhotoBanner title={TITLE} tagline={INTRO} image={{ src: "/images/cedar-detail.webp", position: "50% 50%" }} />
        <Container className="flex flex-col pb-16 pt-16 max-lg:pb-10 max-lg:pt-10">
          {SECTIONS.map((s) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="scroll-mt-[40px] border-t border-olive-grey-line py-12 last:pb-0 max-lg:py-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 max-lg:mb-4">
                <h2 id={`${s.id}-title`} className={HEADING}>
                  {s.q}
                </h2>
                {LOGOS[s.id] && (
                  <span aria-hidden className={`${KEEP_MUTED} inline-flex shrink-0 items-center`}>
                    {LOGOS[s.id]}
                  </span>
                )}
              </div>
              <Answer blocks={s.a} />
            </section>
          ))}
        </Container>
      </main>
    </>
  );
}
