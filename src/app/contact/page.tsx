import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/editorial/PageHero";
import { SHOWROOM } from "@/components/editorial/topics";
import { BODY, BODY_UP, MID, SMALL, WHITE_TEXT } from "@/components/editorial/type";
import { CampaignBar } from "@/components/product/CampaignBar";
import { Header } from "@/components/product/Header";
import { PHONE } from "@/components/support/content";
import { Container } from "@/components/ui/Container";

const INTRO =
  "Not sure which size fits, or what power you need? Our recovery specialists will check it with you and plan delivery. Real advice, zero pressure.";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ODIN on ${PHONE}, Mon–Sat, or visit our showroom at ${SHOWROOM}.`,
};

const SHOWROOM_QUERY = encodeURIComponent(SHOWROOM);
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream";

// Styled as the FAQs: near-black, title and intro. Then the form and our details (after Revel's contact page), and the map.
export default function ContactPage() {
  return (
    <>
      <CampaignBar />
      <Header overlay />
      <main data-header-theme="dark" className={`${WHITE_TEXT} ${BODY_UP} bg-ink text-odin-cream`}>
        <PageHero title="Contact Us" intro={INTRO} />
        <Container className="flex flex-col pb-16 pt-16 max-lg:pb-10 max-lg:pt-10">
          {/* After Revel's contact page: the form in its panel on the left, our details down the right. Phones:
              the form, then the details. */}
          <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-16 pb-16 max-xl:grid-cols-[minmax(0,1fr)_280px] max-xl:gap-10 max-lg:grid-cols-1 max-lg:pb-10">
            <ContactForm />
            <aside aria-label="Contact details" className="flex flex-col gap-9 pt-4 max-lg:gap-7 max-lg:pt-0">
              <div className="flex flex-col gap-2">
                <h2 className={SMALL}>Phone</h2>
                <a href={`tel:${PHONE.replace(/ /g, "")}`} className={`${BODY} ${FOCUS} self-start underline decoration-1 underline-offset-4 hover:opacity-70`}>
                  {PHONE}
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className={SMALL}>Hours</h2>
                <p className={BODY}>Monday to Saturday</p>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className={SMALL}>Showroom</h2>
                <address className={`${BODY} not-italic`}>{SHOWROOM}</address>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${SHOWROOM_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BODY} ${FOCUS} inline-flex items-center gap-2 self-start underline decoration-1 underline-offset-4 hover:opacity-70`}
                >
                  Get Directions <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className={SMALL}>Support</h2>
                <p className={BODY}>
                  Answers to common questions are in our{" "}
                  <a href="/faqs" className={`${FOCUS} underline decoration-1 underline-offset-4 hover:opacity-70`}>
                    FAQs
                  </a>
                  , with warranty, delivery and returns on{" "}
                  <a href="/support" className={`${FOCUS} underline decoration-1 underline-offset-4 hover:opacity-70`}>
                    Support
                  </a>
                  .
                </p>
              </div>
            </aside>
          </div>

          <section aria-labelledby="contact-showroom" className="flex flex-col items-start gap-4 border-t border-olive-grey-line pt-12 max-lg:gap-3 max-lg:pt-8">
            <h2 id="contact-showroom" className={SMALL}>
              Visit Our Showroom
            </h2>
            <address className={`${MID} not-italic`}>{SHOWROOM}</address>
            <iframe
              src={`https://www.google.com/maps?q=${SHOWROOM_QUERY}&z=16&output=embed`}
              title={`ODIN showroom map, ${SHOWROOM}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-4 aspect-[21/9] w-full border border-olive-grey-line bg-ink-raised max-lg:aspect-[4/5]"
            />
          </section>
        </Container>
      </main>
    </>
  );
}
