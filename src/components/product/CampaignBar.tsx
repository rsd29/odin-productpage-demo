import Image from "next/image";
import Link from "next/link";

/**
 * The bar above the header, linking to a campaign. Defaults to the sale; the homepage passes its launch
 * message, with a call to action, linking to About Us.
 */
export function CampaignBar({
  message = "Black Friday: Our biggest sale of the year",
  href = "#",
  cta,
}: {
  message?: string;
  href?: string;
  /** Underlined after the message, e.g. "Read our story". */
  cta?: string;
}) {
  return (
    <Link
      href={href}
      data-campaign-bar
      className="group flex h-16 items-center justify-center gap-3 bg-odin-grey px-20 text-odin-cream max-lg:h-[52px] max-lg:gap-2 max-lg:px-5"
    >
      <span className="min-w-0 truncate py-[2px] font-sans text-[18px] font-medium leading-[1.35] max-lg:text-[15px]">
        {message}
        {cta && (
          <>
            <span aria-hidden className="mx-3 opacity-50 max-sm:hidden">
              |
            </span>
            <span className="underline decoration-1 underline-offset-4 group-hover:opacity-80 max-sm:ml-2">{cta}</span>
          </>
        )}
      </span>
      <Image src="/figma/shared/arrow-cream.svg" alt="" width={18} height={18} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
