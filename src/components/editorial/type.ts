// Type styles for the dark editorial pages (About, FAQs): large title-case Neue Montreal over Manrope body copy.

/** Hero statement. Above the product pages' display size on purpose: it's the page's one big voice. */
export const BIG = "font-display font-medium text-[clamp(38px,6vw,88px)] leading-[1.02] tracking-[-0.02em] text-odin-cream";
/** Each section's statement. */
export const MID = "font-display font-medium text-[clamp(22px,3.4vw,48px)] leading-[1.1] tracking-[-0.015em] text-odin-cream";
/** Category and topic headings on the FAQs, Support and Buy Now Pay Later: a step below MID. */
export const TITLE = "font-display font-medium text-[clamp(20px,2.5vw,36px)] leading-[1.12] tracking-[-0.01em] text-odin-cream";
/** Smaller titles inside a section (values, athlete names, questions). */
export const SMALL = "font-display font-medium text-[clamp(18px,1.6vw,22px)] leading-[1.25] text-odin-cream";
export const NOTE = "font-display font-medium text-[15px] leading-[1.3]";
export const LABEL = "text-label-sm uppercase";
/** Supporting copy: the site's body style, on dark. */
export const BODY = "text-body text-muted-on-dark";
/** For a page's <main> on About, Contact, the FAQs and the support pages: body copy 2px up (17px) for easier reading. */
export const BODY_UP = "[--body-size:17px]";

/** For a page's <main>: every heading and all body copy in white (FAQs, Support, Contact), by flipping the two text colours. */
export const WHITE_TEXT = "[--color-odin-cream:var(--color-white)] [--color-muted-on-dark:var(--color-white)]";
/** Inside WHITE_TEXT, puts the quieter grey back for what isn't copy (search hint, unselected topics, payment logos). */
export const KEEP_MUTED = "[--color-muted-on-dark:#c9c3b6]";
