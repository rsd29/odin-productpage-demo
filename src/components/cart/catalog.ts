// What the cart can offer on its own: the other half of the ritual, add-ons and the empty-bag shortcuts.
// Prices come from each product's own data, so they always match the product pages.

import { NISEKO_COLLECTION, glowHref, nisekoHref, purelightHref } from "../product/routes";
import { PRODUCT_NAME as GLOW_NAME, SIZES as GLOW_SIZES, variantName as glowVariant, type SizeId as GlowSizeId } from "../glow/data";
import { ADDONS, PRODUCT_NAME as NISEKO_NAME, SIZES as NISEKO_SIZES, imageFor, pricingFor, variantName, type ChillerId } from "../product/data";
import {
  PRODUCT_NAME as PURELIGHT_NAME,
  SIZES as PURELIGHT_SIZES,
  WARRANTY_ADDON,
  cutoutFor,
  pricingFor as purelightPricing,
  variantName as purelightVariant,
  type HeaterId,
} from "../purelight/data";
import type { NewLine } from "./CartContext";

const solo = NISEKO_SIZES.solo;

/** Cart lines for a configured product, shared by the buy boxes and the cart's own suggestions. */
export const nisekoLine = (
  size: keyof typeof NISEKO_SIZES,
  finish: "Red Cedar" | "Black",
  chiller: ChillerId = "1hp",
): NewLine => {
  const s = NISEKO_SIZES[size];
  const p = pricingFor(s, chiller);
  return {
    id: `niseko:${size}:${chiller}:${finish}`,
    name: NISEKO_NAME,
    variant: variantName(s, finish, chiller),
    image: imageFor(s, finish),
    href: nisekoHref(size, finish),
    price: p.price ?? 0,
    compareAt: p.compareAt,
    kind: "product",
    category: "ice-bath",
  };
};

export const purelightLine = (
  size: keyof typeof PURELIGHT_SIZES,
  finish: "Red Cedar" | "Black" = "Red Cedar",
  heater: HeaterId = "infrared",
): NewLine => {
  const s = PURELIGHT_SIZES[size];
  const p = purelightPricing(s, heater);
  return {
    id: `purelight:${size}:${heater}:${finish}`,
    name: PURELIGHT_NAME,
    variant: purelightVariant(s, finish, heater),
    image: cutoutFor(s, finish),
    href: purelightHref(size, finish, heater),
    price: p.price ?? 0,
    compareAt: p.compareAt,
    kind: "product",
    category: "sauna",
  };
};

export const glowLine = (size: GlowSizeId): NewLine => {
  const s = GLOW_SIZES[size];
  return {
    id: `glow:${size}`,
    name: GLOW_NAME,
    variant: glowVariant(s),
    image: s.cutout,
    href: glowHref(size),
    price: s.pricing.price ?? 0,
    compareAt: s.pricing.compareAt,
    kind: "product",
    category: "sauna",
  };
};

/** An add-on as its own line (they aren't discounted, so no was price). */
export const accessoryLine = (id: string, name: string, price: number, category: "sauna" | "ice-bath"): NewLine => ({
  id: `addon:${id}`,
  name,
  price,
  kind: "accessory",
  category,
});

const nisekoAddon = (id: (typeof ADDONS)[number]["id"]) => {
  const a = ADDONS.find((x) => x.id === id)!;
  return accessoryLine(a.id, a.name, a.price, "ice-bath");
};

/** Services that come with every order, shown ticked in the cart's services block. */
export const INCLUDED_SERVICES = [
  { title: "White Glove Delivery", note: "Delivered where you want it, with the packaging taken away." },
  { title: "Lifetime Concierge Service", note: "Real people for setup, care and questions, for as long as you own it." },
] as const;

/** The one paid service for now: a 5-year warranty for each kind of product in the bag. */
export const WARRANTY_UPGRADES: { line: NewLine; for: "sauna" | "ice-bath"; note: string }[] = [
  { line: nisekoAddon("tub-warranty"), for: "ice-bath", note: "Extend your ice bath cover to 5 years." },
  {
    line: accessoryLine("sauna-warranty", WARRANTY_ADDON.name, WARRANTY_ADDON.price, "sauna"),
    for: "sauna",
    note: "Extend your sauna cover to 5 years.",
  },
];

// Product upsells, not shown in the cart for now (services come first). Kept so they can come back.

/** "Complete the ritual": offered when the bag has heat but no cold, or cold but no heat. */
export const RITUAL = {
  "ice-bath": {
    line: nisekoLine("solo", "Red Cedar"),
    title: "Add the Niseko Ice Bath",
    note: "Pair your sauna with cold on tap, down to 3°C. One delivery.",
  },
  sauna: {
    line: purelightLine("2p"),
    title: "Add the PureLight Sauna",
    note: "Pair your ice bath with full-spectrum infrared heat. One delivery.",
  },
} as const;

/** "Often added": shown for whichever kinds of product are in the bag. */
export const OFTEN_ADDED: { line: NewLine; for: "sauna" | "ice-bath" }[] = [
  { line: nisekoAddon("filter"), for: "ice-bath" },
  { line: nisekoAddon("tub-warranty"), for: "ice-bath" },
  { line: accessoryLine("sauna-warranty", WARRANTY_ADDON.name, WARRANTY_ADDON.price, "sauna"), for: "sauna" },
];

/** Empty bag: a few ways in, by what people are shopping for. */
export const SHOP_BY_NEED = [
  { label: "After training", href: NISEKO_COLLECTION, image: solo.image, note: "Niseko Ice Bath" },
  { label: "Made for two", href: purelightHref("3p"), image: PURELIGHT_SIZES["3p"].image, note: "PureLight 3P" },
  { label: "Small spaces", href: glowHref("1p"), image: "/figma/home/glow-plus.webp", note: "Glow+ Infrared Sauna" },
] as const;
