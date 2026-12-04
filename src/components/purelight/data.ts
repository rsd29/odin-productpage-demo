// Source: masseusehealth.co/products/purelight-indoor-infrared-sauna (product JSON, page copy and specs,
// November 2026). Prices are the Black Friday sale prices listed there. The range is now sold as an outdoor
// sauna in two finishes (Red Cedar and Black: the same sauna) and three heater setups; only the Infrared
// setup has a price so far, the others show "Price TBC" until the client confirms them.

import type { FeatureIconName } from "../ui/FeatureIcon";
import type { GalleryFrames } from "../product/Gallery";
import type { Finish, Pricing } from "../product/data";

export const PRODUCT_NAME = "PureLight Infrared Sauna";
const IMG = "/products/purelight";

export type SizeId = "2p" | "3p";

export type Size = {
  id: SizeId;
  name: string;
  /** Who it suits, from the MHC spec table. */
  bestFor: string;
  capacity: string;
  /** cm, external. */
  external: { width: number; depth: number; height: number };
  /** cm, internal. */
  internal: { width: number; depth: number; height: number };
  /** Net weight, kg. */
  weight: number;
  power: number;
  amps: number;
  /** Front-on product shot for the size card (caption cropped off). */
  image: string;
  /** The same shot cut out on transparent and cropped tight, for white cards drawn to scale. */
  cutout: string;
  /** Black finish: a 3/4 view, cut out. */
  black: { cutout: string };
  pricing: Pricing;
};

export const SIZES: Record<SizeId, Size> = {
  "2p": {
    id: "2p",
    name: "2P",
    bestFor: "Solo sessions, couples and smaller spaces",
    capacity: "2 people",
    external: { width: 130, depth: 104.9, height: 195.2 },
    internal: { width: 120.8, depth: 95.6, height: 180.9 },
    weight: 175,
    power: 2230,
    amps: 10,
    image: `${IMG}/variant-2p.webp`,
    cutout: `${IMG}/cutout-2p.webp`,
    black: { cutout: `${IMG}/black/cutout-2p.webp` },
    pricing: { price: 6877, compareAt: 9995, save: 3118, discountPct: 31 },
  },
  "3p": {
    id: "3p",
    name: "3P",
    bestFor: "Shared sessions, families and extra room",
    capacity: "3 people",
    external: { width: 163, depth: 105, height: 195 },
    internal: { width: 153.8, depth: 95.6, height: 180.9 },
    weight: 211,
    power: 2560,
    amps: 15,
    image: `${IMG}/variant-3p.webp`,
    cutout: `${IMG}/cutout-3p.webp`,
    black: { cutout: `${IMG}/black/cutout-3p.webp` },
    pricing: { price: 7877, compareAt: 10995, save: 3118, discountPct: 28 },
  },
};

export const SIZE_ORDER: SizeId[] = ["2p", "3p"];

export type HeaterId = "infrared" | "hybrid" | "traditional";

/** Heater setups, chosen in the buy box. Same cabin for each; only the heat source changes. */
export const HEATERS: { id: HeaterId; name: string; note: string }[] = [
  { id: "infrared", name: "Infrared", note: "Mica and full-spectrum infrared panels" },
  { id: "hybrid", name: "DualCore", note: "Infrared panels plus a traditional sauna stove" },
  { id: "traditional", name: "Traditional", note: "A sauna stove with stones, for classic heat and steam" },
];

export const heaterById = (id: HeaterId) => HEATERS.find((h) => h.id === id) ?? HEATERS[0];

/** The price for a size and heater. Only Infrared is priced so far; the others show "Price TBC". */
export const pricingFor = (s: Size, heater: HeaterId): Pricing => (heater === "infrared" ? s.pricing : { save: 0 });

/** The size's cut-out in the chosen finish. */
export const cutoutFor = (s: Size, finish: Finish) => (finish === "Black" ? s.black.cutout : s.cutout);

export const variantName = (s: Size, finish: Finish, heater: HeaterId) =>
  `${s.name} · ${heaterById(heater).name} · ${finish}`;

export const WARRANTY_ADDON = { name: "5 Year Extended Sauna Warranty", price: 495 };

export type RedLightId = "panel";

export type RedLightAddon = {
  id: RedLightId;
  /** In the bag. */
  name: string;
  /** On the buy box card. */
  label: string;
  image: string;
  specs: string[];
  price: number;
};

/**
 * The EverGlow® red light panel, offered as an optional add-on. Panel only: the panel + stand bundle isn't
 * available with the saunas. Name, specs and sale price are from its masseusehealth.co page (client's
 * screenshot, November 2026). The photo is cropped from that screenshot as a stand-in until the real
 * product shots arrive.
 */
const EG = "/products/accessories/everglow";
export const RED_LIGHT_ADDONS: RedLightAddon[] = [
  {
    id: "panel",
    name: "EverGlow® Red Light Panel",
    label: "EverGlow® Red Light Panel",
    image: `${EG}/panel.webp`,
    specs: ["7 wavelengths", "11 smart modes", "App controlled", "Goggles included"],
    price: 1154,
  },
];

export const redLightById = (id: RedLightId | null) => RED_LIGHT_ADDONS.find((r) => r.id === id);

/** Shared by both sizes: everything after each size's own hero shot and dimension drawing. */
const SHARED = [3, 10, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 19].map((n) => `${IMG}/${n}.webp`);
const RED_CEDAR: Record<SizeId, string[]> = {
  "2p": [`${IMG}/1.webp`, ...SHARED, `${IMG}/20.webp`],
  "3p": [`${IMG}/2.webp`, ...SHARED, `${IMG}/21.webp`],
};

/** Black renders per size and heater (front, then an angle), from the client's render set. */
const B = `${IMG}/black`;
const BLACK: Record<SizeId, Record<HeaterId, string[]>> = {
  "2p": {
    infrared: [`${B}/2p-infrared-front.webp`, `${B}/2p-infrared-angle.webp`],
    hybrid: [`${B}/2p-hybrid-front.webp`, `${B}/2p-hybrid-angle.webp`],
    traditional: [`${B}/2p-traditional-angle.webp`, `${B}/2p-traditional-side.webp`],
  },
  "3p": {
    infrared: [`${B}/3p-infrared-front.webp`, `${B}/3p-infrared-angle.webp`],
    hybrid: [`${B}/3p-hybrid-front.webp`, `${B}/3p-hybrid-angle.webp`],
    traditional: [`${B}/3p-traditional-front.webp`],
  },
};

/** Gallery key for a finish and heater, e.g. "Black:hybrid". */
export const galleryKey = (finish: Finish, heater: HeaterId) => `${finish}:${heater}`;

/**
 * Every photo set for a size, keyed by finish and heater. Red Cedar has one set for every heater (only the
 * infrared photos exist); Black leads with that heater's renders, then the shared detail photos.
 */
export const gallerySets = (size: SizeId): Record<string, string[]> =>
  Object.fromEntries(
    HEATERS.flatMap((h) => [
      [galleryKey("Red Cedar", h.id), RED_CEDAR[size]],
      [galleryKey("Black", h.id), [...BLACK[size][h.id], ...SHARED]],
    ]),
  );

/** The landscape photos (3:2) and the 5:4 renders; the rest are square and shown whole. */
export const GALLERY_FRAMES: GalleryFrames = {
  ...Object.fromEntries([4, 15, 19].map((n) => [`${IMG}/${n}.webp`, { ratio: 1.5, x: 0.5 }])),
  ...Object.fromEntries(
    Object.values(BLACK)
      .flatMap((byHeater) => Object.values(byHeater).flat())
      .map((src) => [src, { ratio: 1.25, x: 0.5 }]),
  ),
};

/** Key features above the size picker. */
export const HERO_FEATURES: { icon: FeatureIconName; colour: string; title: string; body: string }[] = [
  { icon: "cedar", colour: "text-[#a0503a]", title: "Canadian red cedar", body: "Premium certified timber" },
  { icon: "heat", colour: "text-[#b5562f]", title: "Mica + full-spectrum heat", body: "Three zones, 0–100% power" },
  { icon: "touch", colour: "text-[#637585]", title: "K5 Wi-Fi touchscreen", body: "Plus Smart Life app control" },
  { icon: "audio", colour: "text-[#397f7a]", title: "Bluetooth audio", body: "Speakers, lighting, ventilation" },
];

export const dims = (d: Size["external"]) => `W${d.width} × D${d.depth} × H${d.height} cm`;
