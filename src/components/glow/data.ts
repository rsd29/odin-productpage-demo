// Source: the client's "Glow+ Infrared Indoor Sauna — Website Copy" (features, specs, prices, stock message)
// and web image set, with the current sale prices from masseusehealth.co/products/glow-plus-infrared-indoor-sauna
// (November 2026). The copy's prices ($5,995 and $7,995) are the RRPs, shown struck through.
// One finish only: Canadian Hemlock with a black exterior.

import type { FeatureIconName } from "../ui/FeatureIcon";
import type { GalleryFrames } from "../product/Gallery";
import type { Pricing } from "../product/data";

export const PRODUCT_NAME = "Glow+ Infrared Sauna";
const IMG = "/products/glow";

export type SizeId = "1p" | "2p";

export type Size = {
  id: SizeId;
  name: string;
  bestFor: string;
  capacity: string;
  /** cm, external. */
  external: { width: number; depth: number; height: number };
  /** Net weight, kg. */
  weight: number;
  power: number;
  amps: number;
  /** Studio shot, front three-quarter view. */
  image: string;
  /** The same shot cut out on transparent and cropped tight, for white cards drawn to scale. */
  cutout: string;
  pricing: Pricing;
};

export const SIZES: Record<SizeId, Size> = {
  "1p": {
    id: "1p",
    name: "1P",
    bestFor: "Solo sessions and smaller spaces",
    capacity: "1 person",
    external: { width: 90, depth: 90, height: 190 },
    weight: 91,
    power: 1730,
    amps: 7.2,
    image: `${IMG}/1.webp`,
    cutout: `${IMG}/cutout-1p.webp`,
    pricing: { price: 3877, compareAt: 5995, save: 2118, discountPct: 35 },
  },
  "2p": {
    id: "2p",
    name: "2P",
    bestFor: "A little more room to share",
    capacity: "2 people",
    external: { width: 120, depth: 90, height: 190 },
    weight: 103,
    power: 2050,
    amps: 8.54,
    image: `${IMG}/2.webp`,
    cutout: `${IMG}/cutout-2p.webp`,
    pricing: { price: 4877, compareAt: 7995, save: 3118, discountPct: 39 },
  },
};

export const SIZE_ORDER: SizeId[] = ["1p", "2p"];

export const variantName = (s: Size) => `${s.name} · Black Hemlock`;

export const WARRANTY_ADDON = { name: "5 Year Extended Sauna Warranty", price: 495 };

/** From the copy's "Availability & Service Guarantees". */
export const AVAILABILITY = {
  title: "Limited first-release stock. Pre-order now!",
  note: "Ships from 13 November.",
};

/**
 * The Glow+ user manual PDF. The copy says "Download here" but gives no link yet; once it's set, the manual
 * shows in the buy box's details and under the FAQs.
 */
export const MANUAL_HREF: string | undefined = undefined;

/**
 * Photos from the client's "Glow+ Infrared Indoor Sauna Web Images" set, numbered as supplied. Left out:
 * the touchscreen close-up (11), the latch (17) and the M-branded handle (18), which carry the Masseuse logo.
 */
const p = (n: number) => `${IMG}/${n}.webp`;
/** Infographics, red light, lifestyle and detail shots, shared by both sizes. */
const SHARED = [5, 6, 4, 10, 8, 12, 13, 14, 15, 16, 9].map(p);

export const GALLERY: Record<SizeId, string[]> = {
  // The 1P's own lifestyle shots (7, and 3, captioned "Glow+ 1P") follow its studio shot and drawing.
  "1p": [p(1), p(19), p(7), p(3), ...SHARED],
  "2p": [p(2), p(20), ...SHARED],
};

/**
 * The studio shots and infographics are padded to square, so they're shown whole. The other photos (and the
 * two animations) are 2200 × 1800, cropped square on what matters.
 */
const LANDSCAPE = 2200 / 1800;
export const GALLERY_FRAMES: GalleryFrames = {
  [p(3)]: { ratio: LANDSCAPE, x: 0.5 },
  [p(4)]: { ratio: LANDSCAPE, x: 0.55 },
  [p(7)]: { ratio: LANDSCAPE, x: 0.5 },
  [p(8)]: { ratio: LANDSCAPE, x: 0.4 },
  [p(9)]: { ratio: LANDSCAPE, x: 0.5 },
  [p(10)]: { ratio: LANDSCAPE, x: 0.5 },
  [p(12)]: { ratio: LANDSCAPE, x: 0.7 },
  [p(13)]: { ratio: LANDSCAPE, x: 0.4 },
  [p(14)]: { ratio: LANDSCAPE, x: 0.5 },
  [p(15)]: { ratio: LANDSCAPE, x: 0.45 },
  [p(16)]: { ratio: LANDSCAPE, x: 0.55 },
};

/** Key features above the size picker. */
export const HERO_FEATURES: { icon: FeatureIconName; colour: string; title: string; body: string }[] = [
  { icon: "cedar", colour: "text-[#5c5c5c]", title: "Canadian Hemlock", body: "With a black exterior finish" },
  { icon: "heat", colour: "text-[#b5562f]", title: "Full-spectrum infrared", body: "Adjustable from 30°C to 70°C" },
  { icon: "redlight", colour: "text-[#c0392b]", title: "Red light therapy", body: "Built into the cabin" },
  { icon: "touch", colour: "text-[#637585]", title: "Touchscreen control", body: "Heat, timer and functions" },
];

export const dims = (d: Size["external"]) => `W${d.width} × D${d.depth} × H${d.height} cm`;
