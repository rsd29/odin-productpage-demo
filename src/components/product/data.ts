// Source: masseusehealth.co/products/niseko-ice-bath (pasted page copy) + product imagery.
// Anything the page doesn't state is left undefined and shown as "TBC".

export type SizeId = "solo" | "lux" | "grande";

export type Pricing = {
  price?: number;
  compareAt?: number;
  save: number;
  discountPct?: number;
};

export type Size = {
  id: SizeId;
  name: string;
  /** Short line for the size card. */
  tagline: string;
  /** Full line from the "Niseko Ice Bath Sizes" section. */
  description: string;
  width: number;
  length: number;
  depth: number;
  capacity?: string;
  /** Empty weight, kg. */
  weight?: number;
  /** Variant cut-out (with step). */
  image: string;
  /** Black-finish cut-outs, shown when Black is selected. */
  black: { image: string };
  /** With the 1HP chiller. */
  withChiller: Pricing;
  /** The tub on its own, without a chiller. Undefined until confirmed: shown as "Price TBC". */
  tubOnly?: Pricing;
};

export const SIZES: Record<SizeId, Size> = {
  solo: {
    id: "solo",
    name: "Solo",
    tagline: "Compact performance",
    description: "Perfect for individual athletes or spaces where compact performance matters.",
    width: 64,
    length: 135,
    depth: 76,
    capacity: "260 L",
    weight: 95, // placeholder estimate
    image: "/products/niseko/variant-solo.webp",
    black: { image: "/products/niseko/black-1.webp" },
    withChiller: { price: 5577, compareAt: 8495, save: 2918, discountPct: 34 },
    tubOnly: { price: 4995, compareAt: 7995, save: 3000, discountPct: 38 },
  },
  lux: {
    id: "lux",
    name: "Lux",
    tagline: "Extra room",
    description:
      "Ideal for those who want extra room, have larger home gyms or personal recovery spaces.",
    width: 88,
    length: 159,
    depth: 79,
    capacity: "440 L", // placeholder estimate, scaled from Solo
    weight: 125, // placeholder estimate
    image: "/products/niseko/variant-lux.webp",
    black: { image: "/products/niseko/black-3.webp" },
    withChiller: { price: 5877, compareAt: 8995, save: 3118, discountPct: 35 },
  },
  grande: {
    id: "grande",
    name: "Grande",
    tagline: "Elite recovery spaces",
    description: "Engineered for elite recovery spaces, home gyms, or team training environments.",
    width: 113,
    length: 173,
    depth: 75,
    capacity: "580 L", // placeholder estimate, scaled from Solo
    weight: 160, // placeholder estimate
    image: "/products/niseko/variant-grande.webp",
    black: { image: "/products/niseko/black-4.webp" },
    withChiller: { price: 7177, compareAt: 12995, save: 5818, discountPct: 45 },
  },
};

export const SIZE_ORDER: SizeId[] = ["solo", "lux", "grande"];

export type ChillerId = "1hp" | "tub";

export type Chiller = {
  id: ChillerId;
  name: string;
  image: string;
  /** Ticked spec lines on the card. */
  specs: string[];
};

/**
 * The two ways to buy a Niseko: with the 1HP chiller, or the tub on its own. A MOCK-UP for the client: the
 * tub-only price is confirmed for the Solo only (see `tubOnly`), and the tub-only lines are drafts.
 */
export const CHILLERS: Chiller[] = [
  {
    id: "1hp",
    name: "1HP Chiller",
    image: "/products/niseko/chiller.webp",
    specs: ["Low of 3°C", "Heats to 35°C", "Ozone filtration", "App controlled"],
  },
  {
    id: "tub",
    name: "Tub Only",
    image: "/products/niseko/tub-only.webp",
    specs: ["Fill with ice and water", "Same 316 steel tub and cover", "Add the 1HP chiller later"],
  },
];

export const chillerById = (id: ChillerId) => CHILLERS.find((c) => c.id === id) ?? CHILLERS[0];

export type AddonId = "filter" | "chiller-warranty" | "tub-warranty";

/** Add-ons that need the chiller: greyed out, with a note, when the tub only is chosen. */
export const NEEDS_CHILLER: AddonId[] = ["filter", "chiller-warranty"];

export const ADDONS: { id: AddonId; name: string; price: number }[] = [
  { id: "filter", name: "Ice Bath Chiller Filter (1HP)", price: 59.95 },
  { id: "chiller-warranty", name: "1 Year Extended Chiller Warranty", price: 495 },
  { id: "tub-warranty", name: "5 Year Extended Ice Bath Warranty", price: 495 },
];

export const FINISHES = ["Red Cedar", "Black"] as const;
export type Finish = (typeof FINISHES)[number];

/** Swatch fill for each finish, shared by the buy box's colour picker and the collection cards. */
export const FINISH_SWATCH: Record<Finish, string> = {
  Black: "linear-gradient(135deg, #474644, #1c1c1b)",
  "Red Cedar":
    "linear-gradient(135deg, rgb(255 255 255 / 0.12), rgb(0 0 0 / 0.1)), repeating-linear-gradient(92deg, #aa704c 0 3px, #bd875e 3px 6px, #b17a55 6px 9px)",
};

export const PRODUCT_NAME = "Niseko Ice Bath";
export const PRODUCT_IMAGE = "/products/niseko/1.webp";

export const money = (n: number) =>
  "$" +
  n.toLocaleString("en-AU", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });

// Non-breaking spaces keep each "W64", "×" pair and "D76 cm" from splitting awkwardly.
export const dims = (s: Size) => `W${s.width}\u00a0× L${s.length}\u00a0× D${s.depth}\u00a0cm`;

/** The price for a size with the 1HP chiller, or as the tub only. */
export const pricingFor = (s: Size, chiller: ChillerId = "1hp"): Pricing =>
  chiller === "tub" ? (s.tubOnly ?? { save: 0 }) : s.withChiller;

/** The size's cut-out for the chosen finish. */
export const imageFor = (s: Size, finish: Finish) => (finish === "Black" ? s.black.image : s.image);

export const variantName = (s: Size, finish: Finish, chiller: ChillerId = "1hp") =>
  `${s.name} ${chiller === "tub" ? "· Tub Only" : `+ ${chillerById(chiller).name}`} · ${finish}`;

export const priceLabel = (p: Pricing) => (p.price ? money(p.price) : "Price TBC");
