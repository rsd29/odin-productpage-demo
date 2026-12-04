"use client";

// The Glow+'s interactive content: hotspots ("Every Detail, Up Close"), the buy-box accordion and the size
// comparison. Source: the client's Glow+ website copy (features overview and specifications).

import Image from "next/image";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SaveChips, CompareSizesDialog } from "../product/CompareSizesModal";
import { EveryDetail, type Detail, type DetailImage } from "../product/EveryDetail";
import { BenefitList, PointGrid, SpecTable, type Benefit, type TechItem } from "../product/TechnicalDetails";
import { glowHref } from "../product/routes";
import { MANUAL_HREF, SIZES, SIZE_ORDER, WARRANTY_ADDON, dims, type SizeId } from "./data";
import { useGlow } from "./GlowContext";

const IMG = "/products/glow";

const DETAIL_IMAGE: DetailImage = {
  src: `${IMG}/cutout-2p.webp`,
  alt: "Glow+ Infrared Sauna 2P, black Hemlock cabin with a glass door",
  ratio: 636 / 966,
};

/** Hotspot positions are fractions of DETAIL_IMAGE. */
const DETAILS: Detail[] = [
  {
    n: "01",
    title: "Hemlock, finished in black",
    at: [0.12, 0.45],
    focus: `${IMG}/7.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "Premium Canadian Hemlock timber with a sleek black exterior finish.",
  },
  {
    n: "02",
    title: "Top ventilation",
    at: [0.69, 0.11],
    focus: `${IMG}/16.webp`,
    frame: { x: 0.55, y: 0.5 },
    body: "Openings in the ceiling keep air moving through the cabin while you sweat.",
  },
  {
    n: "03",
    title: "Full-spectrum infrared",
    at: [0.72, 0.29],
    focus: `${IMG}/13.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "Consistent, full-body warmth, adjustable from 30°C to 70°C.",
  },
  {
    n: "04",
    title: "Red light therapy panel",
    at: [0.67, 0.5],
    focus: `${IMG}/6.webp`,
    frame: { x: 0.25, y: 0.5 }, // the panel, left of the infographic's labels
    body: "Built into the cabin, so red light therapy is part of every session, with no extra device to set up.",
  },
  {
    n: "05",
    title: "Privacy glass",
    at: [0.76, 0.86],
    focus: `${IMG}/3.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "A glass door that keeps the cabin bright while you settle in.",
  },
  {
    n: "06",
    title: "Chromotherapy lighting",
    at: [0.52, 0.1],
    focus: `${IMG}/9.webp`,
    frame: { x: 0.5, y: 0.5 },
    body: "Adjustable LED cabin lighting and built-in speakers set the mood for your session.",
  },
];

/** "Every Detail, Up Close" with the Glow+'s hotspots. */
export function GlowDetails() {
  return <EveryDetail details={DETAILS} image={DETAIL_IMAGE} />;
}

const FEATURES = [
  "Full-spectrum infrared heating",
  "Integrated red light therapy panel",
  "Hemlock timber, black exterior finish",
  "Adjustable from 30°C to 70°C",
  "Touchscreen control panel",
  "Built-in speakers and cabin lighting",
  "Adjustable chromotherapy LED lights",
  "Privacy glass",
  "Top ventilation openings",
  "1P and 2P sizes, for indoor use",
];

const BENEFITS: Benefit[] = [
  { label: "Supports cardiovascular performance", icon: "heart" },
  { label: "Less muscle soreness and stiffness", icon: "soreness" },
  { label: "Better sleep quality", icon: "sleep" },
  { label: "Lower stress, better mood", icon: "mood" },
  { label: "Supports immune resilience", icon: "immune" },
  { label: "Stay loose and move freely", icon: "recovery" },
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
          ["Voltage", ...perSize(() => "240 V")],
          ["Frequency", ...perSize(() => "50–60 Hz")],
          ["Current", ...perSize((id) => `${SIZES[id].amps} A`)],
          ["Power", ...perSize((id) => `${SIZES[id].power.toLocaleString("en-AU")} W`)],
          ["Plug", ...perSize(() => "10 A")],
          ["Phase", ...perSize(() => "Single phase")],
        ]}
      />
    ),
  },
  ...(MANUAL_HREF
    ? [
        {
          id: "manual",
          title: "User Manual",
          icon: "/figma/hero/acc-manual.svg",
          content: (
            <div className="flex flex-col items-start gap-[10px] pl-[30px]">
              <a href={MANUAL_HREF} target="_blank" rel="noreferrer" className="text-body text-odin-grey underline">
                Glow+ user manual (PDF)
              </a>
            </div>
          ),
        },
      ]
    : []),
];

const COMPARE_ROWS: [string, (id: SizeId) => ReactNode][] = [
  ["Best for", (id) => SIZES[id].bestFor],
  ["Size", (id) => dims(SIZES[id].external)],
  ["Capacity", (id) => SIZES[id].capacity],
  ["Timber", () => "Canadian Hemlock, black finish"],
  ["Heating", () => "Full-spectrum infrared, 30°C–70°C"],
  ["Red light therapy", () => "Built in"],
  ["Power", (id) => `${SIZES[id].power.toLocaleString("en-AU")} W · ${SIZES[id].amps} A`],
  ["Warranty", () => `2 years, or 5 years (+$${WARRANTY_ADDON.price})`],
  ["You save", (id) => <SaveChips p={SIZES[id].pricing} />],
];

/** "Which one fits you best?": 1P vs 2P. */
export function GlowCompare() {
  const { compareOpen, setCompareOpen, size } = useGlow();
  const router = useRouter();
  return (
    <CompareSizesDialog
      open={compareOpen}
      onClose={() => setCompareOpen(false)}
      title="Glow+ Sauna Sizes"
      intro="Same Hemlock cabin, infrared heat and red light therapy, sized for a solo setup or a little more room to share."
      columns={SIZE_ORDER.map((id) => ({
        id,
        name: `Glow+ ${SIZES[id].name}`,
        choose: `Choose ${SIZES[id].name}`,
        pricing: SIZES[id].pricing,
        image: <Image src={SIZES[id].image} alt="" fill sizes="220px" className="object-cover" />,
      }))}
      rows={COMPARE_ROWS.map(([label, value]) => [label, (id) => value(id as SizeId)])}
      selected={size}
      // Each size is its own page: choosing the other one opens it.
      onChoose={(id) => id !== size && router.push(glowHref(id as SizeId), { scroll: false })}
    />
  );
}
