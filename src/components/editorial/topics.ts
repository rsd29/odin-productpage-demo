// Content shape shared by the FAQs and Support pages (see TopicBrowser).

/** The showroom, as listed in the footer and on the homepage. */
export const SHOWROOM = "117 York Street, South Melbourne VIC 3205";

/** A list entry; `label` is its bold lead-in, e.g. "Brisbane & Gold Coast:". */
export type Item = string | { label: string; text: string };
/** A paragraph, a subheading inside an answer, or a list. Text can hold links, written [label](/path) or [label](#id). */
export type Block = string | { heading: string } | { list: Item[]; ordered?: boolean };

/** `id` is the question's own link: /faqs#id. */
export type Question = { id: string; q: string; a: Block[] };
export type Category = { id: string; title: string; intro?: string; questions: Question[] };

const itemText = (i: Item) => (typeof i === "string" ? i : `${i.label} ${i.text}`);

/** An answer as plain text, for the search and the structured data. */
export const answerText = (a: Block[]) =>
  a
    .map((b) => (typeof b === "string" ? b : "heading" in b ? b.heading : b.list.map(itemText).join(" ")))
    .join(" ")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1");
