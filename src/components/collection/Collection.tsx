"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState, type ReactNode } from "react";
import { CampaignBadge } from "../ui/CampaignBadge";
import { FramedImage } from "../ui/FramedImage";
import {
  FINISHES,
  FINISH_SWATCH,
  SIZES as NISEKO_SIZES,
  SIZE_ORDER as NISEKO_ORDER,
  imageFor,
  money,
  priceLabel,
  type Finish,
  type Pricing,
  type SizeId as NisekoSizeId,
} from "../product/data";
import { accessoryHref, glowHref, nisekoHref, purelightHref, type SaunaHeat } from "../product/routes";
import { ACCESSORIES, ACCESSORY_ORDER, fromPrice, type AccessoryId } from "../accessories/data";
import { AccessoryImage } from "../accessories/AccessoryImage";
import { GlowCutout } from "../glow/GlowCutout";
import { SIZES as GLOW_SIZES, SIZE_ORDER as GLOW_ORDER, type SizeId as GlowSizeId } from "../glow/data";
import { VARIANT_FRAME } from "../product/SizeCutout";
import { PureLightCutout } from "../purelight/PureLightCutout";
import {
  SIZES as PURELIGHT_SIZES,
  SIZE_ORDER as PURELIGHT_ORDER,
  pricingFor as purelightPricing,
  type HeaterId,
  type SizeId as PureLightSizeId,
} from "../purelight/data";

// Collection grids: one card per size, each linking to that size's own page. Niseko cards have a colour
// switch that swaps the photo (and the hover shot) and carries the colour through to the product page.

/** `from`: false for a single fixed price (accessories); the label space is kept so prices line up. */
function FromPrice({ p, from = true }: { p: Pricing; from?: boolean }) {
  return (
    <p className="flex flex-col gap-1">
      {/* No price yet: "Price TBC" stands alone. */}
      <span className={`text-label-sm uppercase text-muted ${p.price && from ? "" : "invisible"}`}>From</span>
      <span className="flex flex-wrap items-baseline gap-x-3">
        <span className="text-h3 tabular-nums text-odin-grey">{priceLabel(p)}</span>
        {p.compareAt && <s className="text-h5 font-normal tabular-nums text-muted decoration-[1.5px]">{money(p.compareAt)}</s>}
      </span>
    </p>
  );
}

const ArrowRight = () => (
  <svg aria-hidden width="18" height="18" viewBox="0 0 14 14" fill="none">
    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * A size card, after the Vital+ collection cards: a square photo that swaps to a lifestyle shot on hover,
 * the saving pinned top left, then the name and a one-line description, the price with an arrow, and (for
 * the Niseko) the colour switch under a hairline.
 * The photo and the name both link to the size's page; the photo link is hidden from screen readers and
 * the keyboard, so each card is announced once.
 */
function Card({
  href,
  name,
  image,
  hover,
  note,
  pricing,
  colour,
  tag,
  from,
}: {
  /** Show "From" over the price (default); false for a single price. */
  from?: boolean;
  /** Small label over the name, e.g. "Indoor". */
  tag?: string;
  href: string;
  name: string;
  image: ReactNode;
  /** Lifestyle photo shown on hover (decorative: the card is already named). Without one, the photo stays. */
  hover?: string;
  /** One line under the name: what the size is for. */
  note: string;
  pricing: Pricing;
  colour?: ReactNode;
}) {
  return (
    <li className="group relative flex flex-col gap-5 max-lg:gap-3">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        // White on the white section: a hairline keeps the photo's edge without a coloured box.
        className="relative block aspect-square overflow-hidden rounded-[16px] border border-line bg-white max-lg:rounded-[8px]"
      >
        <div
          className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${hover ? "group-hover:opacity-0" : ""}`}
        >
          {image}
        </div>
        {hover && (
          <Image
            src={hover}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="object-cover opacity-0 transition-[opacity,scale] duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100 motion-reduce:transition-none"
          />
        )}
      </Link>
      {pricing.save > 0 && (
        <CampaignBadge
          campaign={`Save ${money(pricing.save)}`}
          discount={pricing.discountPct ? `−${pricing.discountPct}%` : undefined}
          className="pointer-events-none absolute left-5 top-5 max-lg:left-2.5 max-lg:top-2.5 max-lg:scale-90 max-lg:origin-top-left"
        />
      )}
      {/* Fills the card, and the name block takes the slack, so the price and colours sit on the same line in
          every card of a row however long its description runs. */}
      <div className="flex flex-1 flex-col gap-5 px-2 max-lg:gap-3 max-lg:px-0">
        <div className="flex flex-1 flex-col gap-1.5">
          {tag && <p className="text-label-sm text-muted">{tag}</p>}
          <h3 className="text-h3 text-odin-grey">
            <Link
              href={href}
              className="underline-offset-[6px] decoration-1 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-grey"
            >
              {name}
            </Link>
          </h3>
          <p className="font-sans text-[17px] font-light leading-[1.45] text-muted max-lg:text-[14px]">{note}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <FromPrice p={pricing} from={from} />
          {/* Links to the size's page, like the photo and name. Hidden from screen readers and the keyboard
              (the name is the card's announced link). Fills in when the card is hovered. */}
          <Link
            href={href}
            tabIndex={-1}
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-odin-grey/25 text-odin-grey transition-colors duration-300 group-hover:border-odin-grey group-hover:bg-odin-grey group-hover:text-odin-cream motion-reduce:transition-none max-lg:hidden"
          >
            <ArrowRight />
          </Link>
        </div>
        {colour && <div className="border-t border-line pt-4 max-lg:pt-3">{colour}</div>}
      </div>
    </li>
  );
}

/** Round colour swatches. Picking one swaps the card's photos and the colour its links open in. */
function ColourSwitch({ name, finish, onChange }: { name: string; finish: Finish; onChange: (f: Finish) => void }) {
  return (
    <fieldset className="flex items-center gap-3">
      <legend className="sr-only">Colour for {name}</legend>
      <div className="flex gap-2">
        {FINISHES.map((f) => (
          <label key={f} className="cursor-pointer" title={f}>
            <input
              type="radio"
              name={`finish-${name}`}
              value={f}
              checked={finish === f}
              onChange={() => onChange(f)}
              className="peer sr-only"
            />
            <span className="sr-only">{f}</span>
            <span
              aria-hidden
              className="block size-7 rounded-full border border-black/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)] ring-offset-2 ring-offset-white transition-shadow duration-150 peer-checked:ring-[1.5px] peer-checked:ring-odin-grey peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-odin-grey motion-reduce:transition-none"
              style={{ background: FINISH_SWATCH[f] }}
            />
          </label>
        ))}
      </div>
      <span className="font-sans text-[15px] font-light text-muted max-lg:text-[13px]">{finish}</span>
    </fieldset>
  );
}

/**
 * Columns for a collection grid: up to four across, but never more columns than cards, so a row is never
 * half empty. Four cards go 2×2 below 1280px, where four across gets too tight. Phones: two across.
 */
function gridCols(n: number) {
  if (n >= 4) return "grid-cols-2 xl:grid-cols-4";
  if (n === 3) return "grid-cols-2 lg:grid-cols-3";
  return "max-w-[960px] grid-cols-2";
}

/** Lifestyle shot per finish, shown when a Niseko card is hovered. */
const NISEKO_HOVER: Record<Finish, string> = {
  "Red Cedar": "/products/niseko/2.webp",
  Black: "/images/about/hero.webp",
};

function NisekoCard({ id }: { id: NisekoSizeId }) {
  const [finish, setFinish] = useState<Finish>("Red Cedar");
  const s = NISEKO_SIZES[id];
  const src = imageFor(s, finish);
  return (
    <Card
      href={nisekoHref(id, finish)}
      name={`Niseko ${s.name}`}
      image={<FramedImage src={src} alt={`Niseko ${s.name} in ${finish}`} sizes="(min-width: 1024px) 33vw, 50vw" {...VARIANT_FRAME[src]} />}
      hover={NISEKO_HOVER[finish]}
      note={s.tagline}
      pricing={s.withChiller}
      colour={<ColourSwitch name={s.name} finish={finish} onChange={setFinish} />}
    />
  );
}

export function NisekoCollectionGrid() {
  return (
    <ul className={`mx-auto grid w-full gap-x-4 gap-y-10 max-lg:gap-x-3 max-lg:gap-y-8 ${gridCols(NISEKO_ORDER.length)}`}>
      {NISEKO_ORDER.map((id) => (
        <NisekoCard key={id} id={id} />
      ))}
    </ul>
  );
}

/** Hover shot per finish for the PureLight cards (no black lifestyle photo yet, so its front render). */
const PURELIGHT_HOVER: Record<Finish, (id: PureLightSizeId, heater: HeaterId) => string> = {
  "Red Cedar": () => "/products/purelight/4.webp",
  // The 3P has no traditional front render; its only traditional shot is the front.
  Black: (id, heater) =>
    heater === "traditional" && id === "2p"
      ? "/products/purelight/black/2p-traditional-angle.webp"
      : `/products/purelight/black/${id}-${heater}-front.webp`,
};

function PureLightCard({ id, heater = "infrared", tag }: { id: PureLightSizeId; heater?: HeaterId; tag?: string }) {
  const [finish, setFinish] = useState<Finish>("Red Cedar");
  const s = PURELIGHT_SIZES[id];
  return (
    <Card
      tag={tag}
      href={purelightHref(id, finish, heater)}
      name={`PureLight ${s.name}`}
      image={<PureLightCutout id={id} finish={finish} sizes="(min-width: 1024px) 400px, 45vw" />}
      hover={PURELIGHT_HOVER[finish](id, heater)}
      note={s.bestFor}
      pricing={purelightPricing(s, heater)}
      colour={<ColourSwitch name={`PureLight ${s.name}`} finish={finish} onChange={setFinish} />}
    />
  );
}

/**
 * A product that comes in one colour: its swatch, shown as chosen, and the colour's name. Not a control,
 * so it reads the same as the switches beside it without offering a choice.
 */
function OneColour({ label, swatch }: { label: string; swatch: string }) {
  return (
    <p className="flex items-center gap-3">
      <span className="sr-only">Colour: </span>
      <span
        aria-hidden
        className="block size-7 rounded-full border border-black/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)] ring-[1.5px] ring-odin-grey ring-offset-2 ring-offset-white"
        style={{ background: swatch }}
      />
      <span className="font-sans text-[15px] font-light text-muted max-lg:text-[13px]">{label}</span>
    </p>
  );
}

/** Glow+ comes in one finish (black hemlock), shown as a single swatch. Hover: the 1P in a room, or a session in the 2P. */
const GLOW_HOVER: Record<GlowSizeId, string> = {
  "1p": "/products/glow/7.webp",
  "2p": "/products/glow/4.webp",
};

function GlowCard({ id, tag }: { id: GlowSizeId; tag?: string }) {
  const s = GLOW_SIZES[id];
  return (
    <Card
      tag={tag}
      href={glowHref(id)}
      name={`Glow+ ${s.name}`}
      image={<GlowCutout id={id} sizes="(min-width: 1024px) 400px, 45vw" />}
      hover={GLOW_HOVER[id]}
      note={s.bestFor}
      pricing={s.pricing}
      colour={<OneColour label="Black" swatch={FINISH_SWATCH.Black} />}
    />
  );
}

type Placement = "indoor" | "outdoor";
const PLACEMENTS: { id: Placement | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "indoor", label: "Indoor" },
  { id: "outdoor", label: "Outdoor" },
];
const PLACEMENT_TAG: Record<Placement, string> = { indoor: "Indoor", outdoor: "Outdoor" };
/** Named on the cards when every heat is shown together, since the PureLight appears once per heat. */
const HEAT_TAG: Record<SaunaHeat, string> = { traditional: "Traditional", infrared: "Infrared", dualcore: "DualCore" };
/** The order heats are listed in on the all-saunas page: Infrared first (priced, and both placements), then as in the menu. */
const HEAT_ORDER: SaunaHeat[] = ["infrared", "traditional", "dualcore"];

/** Every sauna card, by heat: the Glow+ is indoor infrared; the PureLight is outdoor, with three heaters. */
const SAUNAS: { key: string; heat: SaunaHeat; placement: Placement; card: (tag: string) => ReactNode }[] = [
  ...GLOW_ORDER.map((id) => ({
    key: `glow-${id}`,
    heat: "infrared" as const,
    placement: "indoor" as const,
    card: (tag: string) => <GlowCard id={id} tag={tag} />,
  })),
  ...(["infrared", "hybrid", "traditional"] as const).flatMap((heater) =>
    PURELIGHT_ORDER.map((id) => ({
      key: `purelight-${heater}-${id}`,
      heat: (heater === "hybrid" ? "dualcore" : heater) as SaunaHeat,
      placement: "outdoor" as const,
      card: (tag: string) => <PureLightCard id={id} heater={heater} tag={tag} />,
    })),
  ),
];

/**
 * A sauna collection: one heat type, or every sauna when `heat` is left out (grouped by heat, each card
 * tagged with its heat). An All / Indoor / Outdoor switch sits over the grid when the collection has both
 * (Infrared, and all saunas); Traditional and DualCore are outdoor only, so they go without it.
 */
export function SaunaCollectionGrid({ heat }: { heat?: SaunaHeat }) {
  const [placement, setPlacement] = useState<Placement | "all">("all");
  const inHeat = heat
    ? SAUNAS.filter((s) => s.heat === heat)
    : HEAT_ORDER.flatMap((h) => SAUNAS.filter((s) => s.heat === h));
  const tagFor = (s: (typeof SAUNAS)[number]) =>
    heat ? PLACEMENT_TAG[s.placement] : `${HEAT_TAG[s.heat]} · ${PLACEMENT_TAG[s.placement]}`;
  const shown = inHeat.filter((s) => placement === "all" || s.placement === placement);
  const choice = new Set(inHeat.map((s) => s.placement)).size > 1;
  return (
    <div className="flex flex-col gap-8 max-lg:gap-6">
      {choice && (
      <fieldset className="mx-auto flex rounded-full border border-line p-1">
        <legend className="sr-only">Show saunas for</legend>
        {PLACEMENTS.map((p) => {
          const count = p.id === "all" ? inHeat.length : inHeat.filter((s) => s.placement === p.id).length;
          return (
            <label key={p.id} className={count ? "cursor-pointer" : "cursor-not-allowed"}>
              <input
                type="radio"
                name={`placement-${heat ?? "all"}`}
                value={p.id}
                checked={placement === p.id}
                disabled={!count}
                onChange={() => setPlacement(p.id)}
                className="peer sr-only"
              />
              <span className="text-label-md block rounded-full px-6 py-2.5 text-odin-grey transition-colors duration-200 peer-checked:bg-odin-grey peer-checked:text-odin-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-odin-grey peer-disabled:text-muted/50 motion-reduce:transition-none max-sm:px-4">
                {p.label}
              </span>
            </label>
          );
        })}
      </fieldset>
      )}
      <ul aria-live="polite" className={`mx-auto grid w-full gap-x-4 gap-y-10 max-lg:gap-x-3 max-lg:gap-y-8 ${gridCols(shown.length)}`}>
        {shown.map((s) => (
          <Fragment key={s.key}>{s.card(tagFor(s))}</Fragment>
        ))}
      </ul>
    </div>
  );
}

function AccessoryCard({ id }: { id: AccessoryId }) {
  const a = ACCESSORIES[id];
  return (
    <Card
      href={accessoryHref(id)}
      name={a.name}
      image={<AccessoryImage accessory={a} sizes="(min-width: 1024px) 33vw, 50vw" />}
      hover={a.hover}
      note={a.tagline}
      pricing={{ price: fromPrice(a), save: 0 }}
      // "From" when there are options (a single filter or a pack).
      from={!!a.options}
    />
  );
}

export function AccessoryCollectionGrid() {
  return (
    <ul className={`mx-auto grid w-full gap-x-4 gap-y-10 max-lg:gap-x-3 max-lg:gap-y-8 ${gridCols(ACCESSORY_ORDER.length)}`}>
      {ACCESSORY_ORDER.map((id) => (
        <AccessoryCard key={id} id={id} />
      ))}
    </ul>
  );
}
