import type { Metadata } from "next";
import { TopicBrowser } from "@/components/editorial/TopicBrowser";
import { answerText } from "@/components/editorial/topics";
import { BODY_UP, WHITE_TEXT } from "@/components/editorial/type";
import { CATEGORIES, INTRO, PHONE, TITLE } from "@/components/faq/content";
import { CampaignBar } from "@/components/product/CampaignBar";
import { Header } from "@/components/product/Header";
import { PhotoBanner } from "@/components/ui/PhotoBanner";

export const metadata: Metadata = { title: "FAQs", description: INTRO };

/** The questions for search engines (schema.org FAQPage). */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CATEGORIES.flatMap((c) =>
    c.questions.map((q) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: { "@type": "Answer", text: answerText(q.a) },
    })),
  ),
};

// Styled as the About page: near-black, hairlines, title-case Neue Montreal. Opens with the same short photo
// banner as Support and the collections. The Support page shares this layout.
export default function FaqsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <CampaignBar />
      <Header />
      <main data-header-theme="dark" className={`${WHITE_TEXT} ${BODY_UP} bg-ink text-odin-cream`}>
        <PhotoBanner title={TITLE} tagline={INTRO} image={{ src: "/images/contrast-therapy.webp", position: "50% 50%" }} />
        <TopicBrowser categories={CATEGORIES} name="the FAQs" noun="answer" phone={PHONE} />
      </main>
    </>
  );
}
