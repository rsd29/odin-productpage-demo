// Every product and collection URL in one place. Each size has its own product page; the collections list
// the sizes. Colours don't get their own pages: a colour chosen on a collection card rides along as
// ?finish=black and the product page opens on it.

import type { Finish, SizeId as NisekoSizeId } from "./data";
import type { HeaterId, SizeId as PureLightSizeId } from "../purelight/data";

export const NISEKO_COLLECTION = "/collections/cedar-ice-baths";
export const ACCESSORIES_COLLECTION = "/collections/accessories";

/** Saunas are collected by heat: Infrared (Glow+ and the PureLight), Traditional and DualCore (the PureLight). */
export const SAUNA_COLLECTIONS = {
  infrared: { label: "Infrared Saunas", href: "/collections/infrared-saunas" },
  traditional: { label: "Traditional Saunas", href: "/collections/traditional-saunas" },
  dualcore: { label: "DualCore Saunas", href: "/collections/dualcore-saunas" },
} as const;
export type SaunaHeat = keyof typeof SAUNA_COLLECTIONS;

/** Every sauna, all three heats together ("Shop all saunas"). */
export const ALL_SAUNAS_COLLECTION = "/collections/saunas";

/** The collection for each PureLight heater (the "hybrid" heater is sold as DualCore). */
export const HEATER_COLLECTION: Record<HeaterId, SaunaHeat> = { infrared: "infrared", hybrid: "dualcore", traditional: "traditional" };

export const GLOW_COLLECTION = SAUNA_COLLECTIONS.infrared.href;
export const PURELIGHT_COLLECTION = SAUNA_COLLECTIONS.infrared.href;

/** Each accessory has its own page under /products, named by its id. */
export const accessoryHref = (id: string) => `/products/${id}`;

/** Glow+ comes in one finish (black), so its pages take no colour. */
export const glowHref = (size: "1p" | "2p") => `/products/glow-plus-infrared-sauna-${size}`;

/** The URL query value for each finish (Red Cedar is the default, so it isn't written). */
const FINISH_PARAM: Record<Finish, string | null> = { "Red Cedar": null, Black: "black" };

export const nisekoHref = (size: NisekoSizeId, finish: Finish = "Red Cedar") => {
  const param = FINISH_PARAM[finish];
  return `/products/niseko-ice-bath-${size}${param ? `?finish=${param}` : ""}`;
};

/** Infrared is the default heater, so it isn't written; the others ride along as ?heater=dualcore or traditional. */
const HEATER_PARAM: Record<HeaterId, string | null> = { infrared: null, hybrid: "dualcore", traditional: "traditional" };

export const purelightHref = (size: PureLightSizeId, finish: Finish = "Red Cedar", heater: HeaterId = "infrared") => {
  const query = new URLSearchParams();
  const f = FINISH_PARAM[finish];
  const h = HEATER_PARAM[heater];
  if (f) query.set("finish", f);
  if (h) query.set("heater", h);
  const q = query.toString();
  return `/products/purelight-infrared-sauna-${size}${q ? `?${q}` : ""}`;
};

/** Reads ?heater= from the address bar (client only). */
export function heaterFromUrl(): HeaterId | null {
  const value = new URLSearchParams(window.location.search).get("heater");
  const match = (Object.entries(HEATER_PARAM) as [HeaterId, string | null][]).find(([, p]) => p && p === value);
  return match ? match[0] : null;
}

/** Writes the chosen heater into the address bar without navigating. */
export function writeHeaterToUrl(heater: HeaterId) {
  const url = new URL(window.location.href);
  const param = HEATER_PARAM[heater];
  if (param) url.searchParams.set("heater", param);
  else url.searchParams.delete("heater");
  window.history.replaceState(window.history.state, "", url);
}

/** Reads ?finish= from the address bar (client only). */
export function finishFromUrl(): Finish | null {
  const value = new URLSearchParams(window.location.search).get("finish");
  const match = (Object.entries(FINISH_PARAM) as [Finish, string | null][]).find(([, p]) => p && p === value);
  return match ? match[0] : null;
}

/** Writes the chosen finish into the address bar without navigating, so a reload or shared link keeps it. */
export function writeFinishToUrl(finish: Finish) {
  const url = new URL(window.location.href);
  const param = FINISH_PARAM[finish];
  if (param) url.searchParams.set("finish", param);
  else url.searchParams.delete("finish");
  window.history.replaceState(window.history.state, "", url);
}

/** New ownership FAQs: who owns ODIN now, and help for customers of the previous business. */
export const NEW_OWNERSHIP = "/new-ownership";
/** The contact form, opened on "Previous ODIN purchase". */
export const CONTACT_PREVIOUS_CUSTOMER = "/contact?type=previous";
