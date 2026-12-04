import { RevealBlock, RevealLines } from "../about/Reveal";
import { Container } from "../ui/Container";
import { BIG, BODY } from "./type";

/** The FAQs' and Contact page's opening: the title and intro on the dark background, under the transparent header. */
export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="relative isolate -mt-[75px] bg-ink pt-[155px] max-lg:-mt-[60px] max-lg:pt-[108px]">
      <Container className="flex flex-col gap-6 max-lg:gap-4">
        <RevealLines as="h1" className={BIG} lines={[title]} />
        <RevealBlock>
          <p className={BODY}>{intro}</p>
        </RevealBlock>
      </Container>
    </section>
  );
}
