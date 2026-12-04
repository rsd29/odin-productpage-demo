import Image from "next/image";
import { Container } from "./Container";

/** A short, full-width photo with the page's title centred over a light, even dark wash (collections and Support). */
export function PhotoBanner({
  title,
  tagline,
  image,
}: {
  title: string;
  /** Under the title. */
  tagline: string;
  /** `position`: the photo's crop (object-position). */
  image: { src: string; position?: string };
}) {
  return (
    <section className="relative isolate flex h-[380px] items-center justify-center overflow-hidden max-lg:h-[300px]">
      <Image
        src={image.src}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/45" />
      <Container className="flex flex-col items-center gap-4 text-center text-odin-cream">
        <h1 className="text-display">{title}</h1>
        <p className="text-h4 max-w-[640px] font-normal text-odin-cream/90">{tagline}</p>
      </Container>
    </section>
  );
}
