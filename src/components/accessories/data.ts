// Accessories: each has a card on the accessories collection and its own page.
// The page template follows masseusehealth.co/products/ice-bath-chiller-filter: gallery, then the name and
// what it fits, the price, a short description, the options as picture cards, Add to Cart and delivery.
// Filter copy, photos and single price are from that page; the pack-of-3 price is from the client.
// The chiller's price is the masseusehealth.co listing. Prices and copy are pending client approval.

export type AccessoryId = "ice-bath-chiller-filter" | "niseko-1hp-chiller";

export type AccessoryOption = {
  id: string;
  label: string;
  /** The option card's picture, and the photo its gallery leads with. */
  image: string;
  /** Undefined until confirmed: shown as "Price TBC", and it can't be added to the bag. */
  price?: number;
};

export type Accessory = {
  id: AccessoryId;
  name: string;
  /** Under the name, e.g. what it fits: "1HP / 2HP". */
  subtitle?: string;
  /** One line for the collection card. */
  tagline: string;
  /** The paragraph under the price. */
  description: string;
  /** Optional ticked lines under the description (specs). */
  points?: string[];
  /** Price when there are no options. */
  price?: number;
  /** Picture cards, e.g. a single filter or a pack of 3. The first is chosen to start. */
  options?: { label: string; values: AccessoryOption[] };
  /** The lead photo (collection card and gallery); options lead with their own. */
  image: string;
  /** "cover" for photos on their own backdrop (default); "contain" for cut-outs on transparent. */
  fit?: "cover" | "contain";
  /** More photos after the lead one, shared by every option. */
  gallery: string[];
  /** Landscape photos in the gallery, by path: width ÷ height. */
  ratios?: Record<string, number>;
  /** Shown when the collection card is hovered. */
  hover?: string;
};

const FILTER = "/products/accessories/chiller-filter";

export const ACCESSORIES: Record<AccessoryId, Accessory> = {
  "ice-bath-chiller-filter": {
    id: "ice-bath-chiller-filter",
    name: "Ice Bath Chiller Filter",
    subtitle: "1HP / 2HP",
    tagline: "20-micron replacement filter for the Niseko chillers",
    description:
      "Keep your ice bath water clean, clear and ready for every plunge. Featuring 20-micron filtration, this replacement filter helps capture fine particles and contaminants for fresher, cleaner water. Compatible with the 1HP 3°C Chiller and 2HP 0°C Chiller only.",
    options: {
      label: "Quantity",
      values: [
        { id: "single", label: "Single Filter", image: `${FILTER}/single.webp`, price: 29.95 },
        { id: "pack-of-3", label: "Pack of 3", image: `${FILTER}/pack-of-3.webp`, price: 59.95 },
      ],
    },
    image: `${FILTER}/single.webp`,
    gallery: [`${FILTER}/carbon-core.webp`, `${FILTER}/20-micron.webp`, `${FILTER}/in-use.webp`],
    ratios: { [`${FILTER}/in-use.webp`]: 1.5 },
    hover: `${FILTER}/in-use.webp`,
  },
  "niseko-1hp-chiller": {
    id: "niseko-1hp-chiller",
    name: "Niseko 1HP Chiller",
    tagline: "The Niseko’s chiller, on its own",
    description:
      "The chiller that comes with every Niseko, sold on its own. It cools your water to 3°C or heats it to 35°C, with ozone filtration and app control.",
    points: ["Low of 3°C", "Heats to 35°C", "Ozone filtration", "App controlled"],
    price: 4995,
    image: "/products/niseko/chiller.webp",
    fit: "contain",
    gallery: [],
  },
};

export const ACCESSORY_ORDER: AccessoryId[] = ["ice-bath-chiller-filter", "niseko-1hp-chiller"];

/** The lowest known price, for the collection card. */
export const fromPrice = (a: Accessory) =>
  a.options ? Math.min(...a.options.values.flatMap((v) => (v.price === undefined ? [] : [v.price]))) : a.price;
