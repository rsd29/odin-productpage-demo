import { SIZES, SIZE_ORDER } from "./data";
import { VARIANT_FRAME } from "./SizeCutout";
import { ACCESSORIES_COLLECTION, ALL_SAUNAS_COLLECTION, GLOW_COLLECTION, NISEKO_COLLECTION, PURELIGHT_COLLECTION, SAUNA_COLLECTIONS, nisekoHref } from "./routes";

/**
 * Header navigation and mega-menu content, shared by the desktop mega menu and the mobile drawer.
 * Ice baths has a mega menu: its products as cards, then a "shop all" panel. Saunas opens the same way
 * in the mobile drawer only (desktop keeps it as a plain link).
 *
 * Menu cards have no prices. Saunas link to their collections; Ice baths shows the Niseko sizes, each
 * linking to its own page.
 */

export type MenuLink = { label: string; href?: string };

export type MenuProduct = {
  name: string;
  href?: string;
  tagline: string;
  img: string;
  /** CSS object-position for the card crop (defaults to centre). */
  focus?: string;
  /** "contain" for cut-outs on transparent, so the whole product shows (defaults to a cover crop). */
  fit?: "cover" | "contain";
  /** Enlarges a contained cut-out that has a lot of empty space around it. */
  zoom?: number;
  /** Call to action for non-product cards (e.g. guides). */
  cta?: string;
};

/**
 * A card slot kept for a product that isn't ready yet: drawn as a grey skeleton (no image, text or link),
 * so the menu keeps its layout. `id` is only a key.
 */
export type MenuPlaceholder = { placeholder: true; id: string };

export type MenuItem = MenuProduct | MenuPlaceholder;

export const isPlaceholder = (item: MenuItem): item is MenuPlaceholder => "placeholder" in item;

export type Menu = {
  id: string;
  label: string;
  products: MenuItem[];
  all: { eyebrow: string; title: string; links: MenuLink[] };
  /** Only in the mobile drawer; the desktop header keeps a plain link for it. */
  mobileOnly?: boolean;
};

/** Where "Shop" links for each product go: its collection, which lists every size. */
export const NISEKO_HREF = NISEKO_COLLECTION;
export const PURELIGHT_HREF = PURELIGHT_COLLECTION;
export const GLOW_HREF = GLOW_COLLECTION;

/** One card per Niseko size, each opening that size's page (the cut-outs, whole and on white). */
const NISEKO_SIZE_CARDS: MenuProduct[] = SIZE_ORDER.map((id) => ({
  name: `Niseko ${SIZES[id].name}`,
  href: nisekoHref(id),
  tagline: SIZES[id].description,
  img: SIZES[id].image,
  fit: "contain",
  // The cut-outs have wide margins: the same zoom as the collection cards, a step larger for the short card.
  zoom: (VARIANT_FRAME[SIZES[id].image]?.zoom ?? 1) * 1.3,
  cta: "Shop now",
}));

/** Top-level header links. Only the ones with an entry in MENUS open a mega menu; the rest are plain links. */
export const NAV_LINKS: { id: string; label: string; href?: string }[] = [
  { id: "saunas", label: "Saunas", href: ALL_SAUNAS_COLLECTION },
  { id: "ice-baths", label: "Ice Baths" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const MENUS: Menu[] = [
  {
    // Same products as the homepage range (HeatOrCold).
    id: "saunas",
    label: "Saunas",
    // One card per heat type, each opening its collection.
    products: [
      {
        name: "Traditional Saunas",
        href: SAUNA_COLLECTIONS.traditional.href,
        tagline: "Classic heat and steam from a sauna stove",
        img: "/products/purelight/15.webp",
        focus: "50% 40%",
      },
      {
        name: "Infrared Saunas",
        href: SAUNA_COLLECTIONS.infrared.href,
        tagline: "The Glow+ indoors and the PureLight outdoors",
        img: "/figma/home/glow-plus.webp",
        focus: "50% 40%",
      },
      {
        name: "DualCore Saunas",
        href: SAUNA_COLLECTIONS.dualcore.href,
        tagline: "Infrared panels plus a traditional stove",
        img: "/products/purelight/4.webp",
        focus: "55% 35%",
      },
    ],
    all: { eyebrow: "SAUNAS", title: "Heat that helps you recover", links: [{ label: "Shop all saunas", href: ALL_SAUNAS_COLLECTION }] },
  },
  {
    id: "ice-baths",
    label: "Ice Baths",
    // The Niseko's three sizes for now, until the rest of the ice bath range is ready.
    products: NISEKO_SIZE_CARDS,
    all: {
      eyebrow: "ICE BATHS",
      title: "Cold on demand, from 3°C",
      links: [{ label: "Shop all ice baths", href: NISEKO_HREF }, { label: "Filters and accessories", href: ACCESSORIES_COLLECTION }],
    },
  },
];

/** Mega menus shown in the desktop header. */
export const DESKTOP_MENUS = MENUS.filter((m) => !m.mobileOnly);
