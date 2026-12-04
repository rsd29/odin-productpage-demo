"use client";

// The PureLight's interactive content: hotspots ("Every Detail, Up Close"), the buy-box accordion and the
// size comparison. Source: masseusehealth.co/products/purelight-indoor-infrared-sauna.

import Image from "next/image";
import type { ReactNode } from "react";
import { SaveChips, CompareSizesDialog } from "../product/CompareSizesModal";
import { EveryDetail, type Detail, type DetailImage } from "../product/EveryDetail";
import { BenefitList, PointGrid, SpecTable, type Benefit, type TechItem } from "../product/TechnicalDetails";
import { SIZES, SIZE_ORDER, WARRANTY_ADDON, dims, type SizeId } from "./data";
import { usePureLight } from "./PureLightContext";
import { useRouter } from "next/navigation";
import { purelightHref } from "../product/routes";

const IMG = "/products/purelight";

const DETAIL_IMAGE: DetailImage = {
  src: `${IMG}/purelight-detail.webp`,
  alt: "PureLight Infrared Sauna in Canadian red cedar with a glass front",
  ratio: 2000 / 2100,
};

/** Hotspot positions are fractions of DETAIL_IMAGE. */
const DETAILS: Detail[] = [
  {
    n: "01",
    title: "Canadian red cedar",
    at: [0.25, 0.55],
    focus: `${IMG}/13.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "Premium certified natural Canadian red cedar, inside and out, for a warm, refined finish.",
  },
  {
    n: "02",
    title: "Chromotherapy lighting",
    at: [0.53, 0.18],
    focus: `${IMG}/17.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "Set the colour of the light to suit your session, with built-in ventilation through the ceiling vent.",
  },
  {
    n: "03",
    title: "Padded backrests",
    at: [0.335, 0.42],
    focus: `${IMG}/19.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "A timber slatted backrest with padded rests, so you can settle in and stay with the ritual.",
  },
  {
    n: "04",
    title: "Glass door, steel handle",
    at: [0.54, 0.5],
    focus: `${IMG}/16.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "A full glass front with a brushed stainless steel handle keeps the cabin bright and open.",
  },
  {
    n: "05",
    title: "Mica + full-spectrum heaters",
    at: [0.65, 0.56],
    focus: `${IMG}/6.webp`,
    frame: {}, // infographic: show it whole
    body: "Heat from every direction: two types of infrared heating, in three groups you can each set from 0–100%.",
  },
  {
    n: "06",
    title: "Under-bench heaters",
    at: [0.6, 0.79],
    focus: `${IMG}/15.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "Heaters below the bench warm your legs and feet, so the heat feels even from head to toe.",
  },
];

/** "Every Detail, Up Close" with the PureLight's hotspots. */
export function PureLightDetails() {
  return <EveryDetail details={DETAILS} image={DETAIL_IMAGE} />;
}

const FEATURES = [
  "Premium certified Canadian red cedar",
  "Mica + full-spectrum infrared heating",
  "Three heater groups, 0–100% power each",
  "K5 Wi-Fi touchscreen control",
  "Smart Life app control and scheduling",
  "Bluetooth audio with built-in speakers",
  "Chromotherapy lighting",
  "Padded backrests and ceiling vent",
  "2P and 3P sizes",
  "Built for outdoor use",
];

const BENEFITS: Benefit[] = [
  { label: "Supports heart health", icon: "heart" },
  { label: "Less muscle soreness and stiffness", icon: "soreness" },
  { label: "Better sleep", icon: "sleep" },
  { label: "Lower stress, better mood", icon: "mood" },
  { label: "Supports immune function", icon: "immune" },
  { label: "Looser joints, freer movement", icon: "recovery" },
];

const SIZE_HEAD = SIZE_ORDER.map((id) => SIZES[id].name);
const perSize = (fn: (id: SizeId) => string) => SIZE_ORDER.map(fn);

export const TECH_ITEMS: TechItem[] = [
  { id: "features", title: "Features", icon: "/figma/hero/acc-features.svg", content: <PointGrid items={FEATURES} /> },
  { id: "benefits", title: "Benefits", icon: "/figma/hero/acc-benefits.svg", content: <BenefitList benefits={BENEFITS} /> },
  {
    id: "dimensions",
    title: "Dimensions",
    icon: "/figma/hero/acc-dimensions.svg",
    content: (
      <SpecTable
        head={SIZE_HEAD}
        rows={[
          ["Width", ...perSize((id) => `${SIZES[id].external.width} cm`)],
          ["Depth", ...perSize((id) => `${SIZES[id].external.depth} cm`)],
          ["Height", ...perSize((id) => `${SIZES[id].external.height} cm`)],
          ["Inside (W × D × H)", ...perSize((id) => {
            const d = SIZES[id].internal;
            return `${d.width} × ${d.depth} × ${d.height} cm`;
          })],
        ]}
      />
    ),
  },
  {
    id: "weight",
    title: "Weight & Capacity",
    icon: "/figma/hero/acc-weight.svg",
    content: (
      <SpecTable
        head={SIZE_HEAD}
        rows={[
          ["Capacity", ...perSize((id) => SIZES[id].capacity)],
          ["Net weight", ...perSize((id) => `${SIZES[id].weight} kg`)],
        ]}
      />
    ),
  },
  {
    id: "electrical",
    title: "Electrical",
    icon: "/figma/hero/acc-electrical.svg",
    content: (
      <SpecTable
        head={SIZE_HEAD}
        rows={[
          ["Voltage", ...perSize(() => "220 V")],
          ["Current", ...perSize((id) => `${SIZES[id].amps} A`)],
          ["Power", ...perSize((id) => `${SIZES[id].power.toLocaleString("en-AU")} W`)],
          ["Heating", "Mica + full-spectrum infrared"],
          ["Control", "K5 touchscreen, Smart Life app (2.4 GHz Wi-Fi)"],
        ]}
      />
    ),
  },
  {
    id: "manual",
    title: "User Manual",
    icon: "/figma/hero/acc-manual.svg",
    content: (
      <div className="flex flex-col items-start gap-[10px] pl-[30px]">
        <a
          href="https://cdn.shopify.com/s/files/1/0657/1160/3884/files/PureLight_Sauna_User_Manual-compressed.pdf?v=1792157662"
          target="_blank"
          rel="noreferrer"
          className="text-body text-odin-grey underline"
        >
          PureLight user manual (PDF)
        </a>
        <a
          href="https://cdn.shopify.com/s/files/1/0657/1160/3884/files/K5_Control_Panel_Guide_User_Manual.pdf?v=1792157609"
          target="_blank"
          rel="noreferrer"
          className="text-body text-odin-grey underline"
        >
          K5 touch panel guide (PDF)
        </a>
      </div>
    ),
  },
];

const COMPARE_ROWS: [string, (id: SizeId) => ReactNode][] = [
  ["Best for", (id) => SIZES[id].bestFor],
  ["Size", (id) => dims(SIZES[id].external)],
  ["Capacity", (id) => SIZES[id].capacity],
  ["Timber", () => "Canadian red cedar"],
  ["Heating", () => "Infrared, DualCore or Traditional"],
  ["Power", (id) => `${SIZES[id].power.toLocaleString("en-AU")} W · ${SIZES[id].amps} A`],
  ["Warranty", () => `2 years, or 5 years (+$${WARRANTY_ADDON.price})`],
  ["You save", (id) => <SaveChips p={SIZES[id].pricing} />],
];

/** "Which one fits you best?": 2P vs 3P. */
export function PureLightCompare() {
  const { compareOpen, setCompareOpen, size, finish, heater } = usePureLight();
  const router = useRouter();
  return (
    <CompareSizesDialog
      open={compareOpen}
      onClose={() => setCompareOpen(false)}
      title="PureLight Sauna Sizes"
      intro="Same cedar cabin and heating, sized for how you like to sweat."
      columns={SIZE_ORDER.map((id) => ({
        id,
        name: `PureLight ${SIZES[id].name}`,
        choose: `Choose ${SIZES[id].name}`,
        pricing: SIZES[id].pricing,
        image: <Image src={SIZES[id].image} alt="" fill sizes="220px" className="object-cover" />,
      }))}
      rows={COMPARE_ROWS.map(([label, value]) => [label, (id) => value(id as SizeId)])}
      selected={size}
      // Each size is its own page: choosing the other one opens it.
      onChoose={(id) => id !== size && router.push(purelightHref(id as SizeId, finish, heater), { scroll: false })}
    />
  );
}
