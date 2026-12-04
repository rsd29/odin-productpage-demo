import type { Metadata } from "next";
import Link from "next/link";
import { TopicBrowser } from "@/components/editorial/TopicBrowser";
import { answerText } from "@/components/editorial/topics";
import { BODY, BODY_UP, LABEL, NOTE, WHITE_TEXT } from "@/components/editorial/type";
import { CATEGORIES, INTRO, LEAD, TITLE } from "@/components/faq/ownership";
import { CampaignBar } from "@/components/product/CampaignBar";
import { Header } from "@/components/product/Header";
import { CONTACT_PREVIOUS_CUSTOMER } from "@/components/product/routes";
import { PHONE } from "@/components/support/content";
import { Container } from "@/components/ui/Container";
import { PhotoBanner } from "@/components/ui/PhotoBanner";

export const metadata: Metadata = { title: "New ownership FAQs", description: INTRO };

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

const LINK = "text-odin-cream underline decoration-1 underline-offset-4 hover:opacity-70";

/** "Need to get in touch?": under the category column (after the questions on phones). */
function GetInTouch() {
  return (
    <div className="flex flex-col gap-4 border-t border-olive-grey-line pt-6">
      <p className={`${NOTE} text-odin-cream`}>Need to get in touch?</p>
      <div className="flex flex-col gap-2">
        <p className={`${LABEL} text-muted-on-dark`}>New purchases, delivery or warranty</p>
        <p className={BODY}>
          Call our Australian customer care team on{" "}
          <a href={`tel:${PHONE.replace(/ /g, "")}`} className={`${LINK} whitespace-nowrap`}>
            {PHONE}
          </a>{" "}
          or{" "}
          <Link href="/contact" className={LINK}>
            send us a message
          </Link>
          .
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <p className={`${LABEL} text-muted-on-dark`}>A purchase from the previous ODIN business</p>
        <p className={BODY}>
          Use our{" "}
          <Link href={CONTACT_PREVIOUS_CUSTOMER} className={LINK}>
            previous customer assistance form
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

// Laid out as the FAQs page: photo banner, then the questions by category with a search.
export default function NewOwnershipPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <CampaignBar />
      <Header />
      <main data-header-theme="dark" className={`${WHITE_TEXT} ${BODY_UP} bg-ink text-odin-cream`}>
        <PhotoBanner title={TITLE} tagline={INTRO} image={{ src: "/images/about/legacy.webp", position: "50% 60%" }} />
        <Container className="flex flex-col gap-3 pt-12 max-lg:pt-8">
          <p className={BODY}>{LEAD}</p>
          <p className={BODY}>
            Affected by the previous ODIN business?{" "}
            <a href="#previous-customers" className={LINK}>
              Jump to support for previous customers
            </a>
          </p>
        </Container>
        <TopicBrowser categories={CATEGORIES} name="the new ownership FAQs" noun="answer" phone={PHONE} help={<GetInTouch />} />
      </main>
    </>
  );
}
