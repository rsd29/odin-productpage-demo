// Launch copy: the client's "About us / founder content for launch", word for word, with ODIN in capitals as
// everywhere on the site. Used by the launch About Us page (/about/new).

import type { FounderContent } from "../product/FounderStory";

/** The new ownership questions, further down the launch page. */
const OWNERSHIP_SECTION = "#new-ownership";

/** A paragraph, or a line set as a pull quote in its place. */
export type StoryBlock = string | { quote: string };

/**
 * "A New Beginning for ODIN Ice Baths": an opening, then three chapters. The chapter headings "The
 * Acquisition" and "The Previous Business" are added for the layout; "A Stronger Future for ODIN" is the
 * client's. The two figures repeat facts from the copy.
 */
export const LAUNCH_STORY = {
  title: ["A New Beginning", "for ODIN Ice Baths"],
  lede: "ODIN Ice Baths made its mark with beautifully crafted ice baths, distinctive Australian design and a bold vision for cold-water recovery.",
  statement: "Now, a new chapter begins.",
  chapters: [
    {
      title: "The Acquisition",
      blocks: [
        "The ODIN brand has been acquired by Michael Clark, owner of Masseuse Health Co and Masseuse Massage Chairs, bringing 17 years of experience in the Australian health and wellness industry to ODIN.",
        "The acquisition brings together ODIN’s distinctive design and craftsmanship with the operational expertise and dedicated customer support of a business that knows what it takes to deliver exceptional products.",
      ],
    },
    {
      title: "The Previous Business",
      blocks: [
        "It’s an exciting opportunity to build on what made ODIN special. But we must also acknowledge the difficult experiences many customers had under the previous ownership.",
        "When the previous business collapsed, customers lost thousands of dollars on orders that were never fulfilled. Others were left with faulty products and nowhere to turn for help.",
        { quote: "Those experiences matter. And they won’t be overlooked as ODIN moves forward." },
        "We’re committed to providing practical assistance to customers affected by the previous ODIN business. If you were left out of pocket or need support with an existing ODIN ice bath, please get in touch so we can talk through the options available to you.",
        "We know that rebuilding confidence in ODIN won’t happen overnight, and we don’t expect anyone to take our word for it. The difference will be in the products we deliver, the promises we keep and the way we look after people along the way.",
      ],
    },
    {
      title: "A Stronger Future for ODIN",
      figures: [
        { figure: "17 years", text: "Building the Masseuse family of brands" },
        { figure: "4.9 / 5", text: "Customer rating on ProductReview & Google" },
      ],
      blocks: [
        "Behind the new ODIN is the same team that has spent 17 years building Masseuse Health Co and Masseuse Massage Chairs, with a 4.9 out of 5-star customer rating on both ProductReview and Google.",
      ],
      // Desktop: three columns across the page, then the ambition as a closing statement.
      pillars: [
        "Under Masseuse Health Co, ODIN’s distinctive designs will be supported by established manufacturing partners, rigorous quality standards and an experienced Australian customer care team.",
        "Products will be ready to ship before they’re sold, with clear delivery timeframes and reliable fulfilment. Every new purchase will also be backed by dependable warranties and ongoing after-sales support.",
        "With these foundations in place, we can focus on realising the potential of ODIN’s distinctive design and craftsmanship, while giving customers confidence in the business behind the products.",
      ],
      statement:
        "Our ambition is to establish ODIN as one of the world’s leading ice bath brands, recognised for exceptional products and a customer experience to match.",
    },
  ] as {
    title: string;
    figures?: { figure: string; text: string }[];
    blocks: StoryBlock[];
    pillars?: string[];
    statement?: string;
  }[],
  close: { title: "Welcome to a new beginning for ODIN Ice Baths.", line: "Proudly backed by Masseuse Health Co." },
  ctas: [
    { label: "Learn about ODIN’s new ownership", href: OWNERSHIP_SECTION },
  ],
};

/** Michael's note, for the founder section of the launch page. */
export const LAUNCH_FOUNDER: FounderContent = {
  title: "An Icon Worth Bringing Back",
  lead: "A note from ODIN’s new owner, Michael Clark.",
  blocks: [
    "When I first considered acquiring ODIN Ice Baths, I saw enormous potential. But I also knew the brand came with a difficult history.",
    "What stood out to me was the product itself. Beautifully crafted ice baths, unmistakable in their design, with the kind of attention to detail you rarely see.",
    "After 17 years building Masseuse Health Co and Masseuse Massage Chairs, I’ve learned that making an exceptional product is only half the job. You also need a business that delivers on its promises, takes care of its customers and stands behind every product it sells.",
    "I saw an opportunity to bring those foundations to ODIN. To preserve the craftsmanship that made it special, give the brand the stability it needed and build something even better for the people who invest in its products.",
    "But I know a new beginning for ODIN doesn’t erase what happened to its customers.",
    "Their experiences matter, and I don’t want anyone to feel they’ve been forgotten simply because the brand has changed hands.",
    "We’re committed to providing practical assistance to those left out of pocket and helping existing ODIN owners access the support they need. If you’re one of those customers, I’d encourage you to get in touch with us directly.",
    { quote: "I know it will take time to rebuild trust, but we’re committed to earning that through our actions." },
    // Set large, under the pull quote, on the left of the finish.
    { quote: "For anyone investing in an ODIN today, I want the experience of owning one to be every bit as exceptional as the product itself." },
    "From your first enquiry to years of ownership, you should expect outstanding craftsmanship, straightforward service and people who stand by their word.",
    "That’s the ODIN we’re committed to building.",
  ],
  name: "Michael Clark",
  roles: ["New Owner, ODIN Ice Baths", "Owner, Masseuse Health Co & Masseuse Massage Chairs"],
  cta: { label: "Read about ODIN’s new ownership and FAQs", href: OWNERSHIP_SECTION },
  // From the pull quote on, the note closes underneath, across the width; the rest sits beside his video.
  finale: 7,
};

/**
 * The three brands, for the flip cards. DRAFT: years and highlights are placeholders written for the layout
 * (only the 17 years, the 30,000+ customers and the 4.9-star rating come from the client's copy). Confirm
 * before launch.
 */
/**
 * A brand's logo for its card: drawn in cream on the dark front (the file is used as a mask, so any single-colour
 * SVG or transparent PNG works). `ratio` is width ÷ height.
 */
export type BrandLogo = { src: string; ratio: number };

export const BRANDS: { name: string; since: string; logo?: BrandLogo; lead: string; facts: string[] }[] = [
  {
    name: "Masseuse Massage Chairs",
    logo: { src: "/brand/masseuse-massage-chairs.webp", ratio: 2000 / 661 },
    since: "Since 2009",
    lead: "Where it started: premium massage chairs for Australian homes, chosen for comfort, quality and care that lasts.",
    facts: ["17 years in Australian wellness", "30,000+ customers", "4.9-star rating on ProductReview and Google"],
  },
  {
    name: "Masseuse Health Co.",
    logo: { src: "/brand/masseuse-health-co.svg", ratio: 4001 / 1325 },
    since: "The family of brands",
    lead: "The home of Masseuse Massage Chairs and now ODIN, with established manufacturing partners and an Australian customer care team behind every product.",
    facts: ["Family-owned, based in Melbourne", "Showroom in South Melbourne", "Warranties and after-sales support on every purchase"],
  },
  {
    name: "ODIN",
    since: "A new beginning",
    logo: { src: "/brand/odin-logo.svg", ratio: 1669.6 / 477 },
    lead: "Distinctive Australian-designed ice baths and saunas, now backed by Masseuse Health Co. and ready to ship before they’re sold.",
    facts: ["Acquired by Michael Clark", "Same craftsmanship, stronger foundations", "Support for previous ODIN customers"],
  },
];
