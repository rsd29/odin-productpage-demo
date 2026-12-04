"use client";

import Link from "next/link";
import { FeatureIcon } from "../ui/FeatureIcon";
import { glowHref } from "../product/routes";
import { Availability, Checkout, OptionRow, PriceBlock } from "../product/BuyBox";
import { Gallery } from "../product/Gallery";
import { StickyBuyBar } from "../product/StickyBar";
import { TechnicalDetails } from "../product/TechnicalDetails";
import { money } from "../product/data";
import {
  AVAILABILITY,
  GALLERY,
  GALLERY_FRAMES,
  HERO_FEATURES,
  PRODUCT_NAME,
  SIZES,
  SIZE_ORDER,
  WARRANTY_ADDON,
  variantName,
  type SizeId,
} from "./data";
import { TECH_ITEMS } from "./details";
import { GlowCutout } from "./GlowCutout";
import { useGlow } from "./GlowContext";
import { useCart } from "../cart/CartContext";
import { accessoryLine, glowLine } from "../cart/catalog";

/** Adds the Glow+ in this page's size, plus the extended warranty if ticked, to the bag. */
function useAddGlow() {
  const { size, warranty } = useGlow();
  const { add } = useCart();
  return () =>
    add([glowLine(size), ...(warranty ? [accessoryLine("sauna-warranty", WARRANTY_ADDON.name, WARRANTY_ADDON.price, "sauna")] : [])]);
}

/** Each size has its own page, so its own studio shot and dimension drawing lead the gallery. */
export function GlowGallery() {
  const { size } = useGlow();
  return <Gallery sets={{ [size]: GALLERY[size] }} current={size} frames={GALLERY_FRAMES} />;
}

export function GlowStickyBar() {
  const { size, warranty } = useGlow();
  const onAdd = useAddGlow();
  const s = SIZES[size];
  return (
    <StickyBuyBar
      name={PRODUCT_NAME}
      detail={variantName(s)}
      pricing={s.pricing}
      extra={warranty ? WARRANTY_ADDON.price : 0}
      onAdd={onAdd}
    />
  );
}

/** A size, linking to that size's own page. Cut-outs on white, drawn to scale; the current page's size is outlined. */
function SizeCard({ id }: { id: SizeId }) {
  const { size } = useGlow();
  const s = SIZES[id];
  const selected = size === id;
  return (
    <Link
      href={glowHref(id)}
      scroll={false}
      aria-current={selected ? "page" : undefined}
      className={`flex min-w-0 flex-1 flex-col items-start gap-1 overflow-hidden rounded-[6px] bg-white px-[18px] pt-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-odin-grey max-lg:px-3 max-lg:pt-3 ${
        selected ? "border-[1.5px] border-odin-grey" : "border border-line hover:border-muted"
      }`}
    >
      <span className="text-h5 text-odin-grey">{s.name}</span>
      <span className="text-body mb-2 text-muted max-lg:text-[13px]">{s.bestFor}</span>
      <span className="relative mt-auto h-[170px] w-full shrink-0 max-lg:h-[120px]">
        <GlowCutout id={id} sizes="(min-width: 1024px) 260px, 40vw" />
      </span>
    </Link>
  );
}

export function GlowBuyBox() {
  const { size, warranty, setWarranty, total, setCompareOpen } = useGlow();
  const addToCart = useAddGlow();
  const s = SIZES[size];

  return (
    <div className="@container flex min-w-0 flex-1 flex-col gap-[18px]">
      <h1 className="text-product-title text-odin-grey">
        {PRODUCT_NAME} <span className="whitespace-nowrap">– {s.name}</span>
      </h1>

      <p className="text-body text-muted">
        Step into your own private sanctuary and let steady infrared heat, red light therapy and quiet cabin comfort
        turn any day into a full-body reset.
      </p>

      <PriceBlock pricing={s.pricing} />

      {/* Two across when each box has room for one-line copy (≥ 240px), otherwise one column. */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
        {HERO_FEATURES.map((f) => (
          <div key={f.title} className="flex items-center gap-3 rounded-[6px] bg-warm-off-white px-4 py-3">
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-white ${f.colour}`}>
              <FeatureIcon name={f.icon} size={20} />
            </span>
            <span className="flex min-w-0 flex-col gap-[2px]">
              <span className="font-display text-[14px] font-medium leading-[1.3] whitespace-nowrap text-odin-grey">{f.title}</span>
              <span className="font-sans text-[13px] font-light leading-[1.4] text-muted">{f.body}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="h-px w-full bg-line" />

      {/* Size */}
      <div className="flex items-center gap-2">
        <h2 className="text-h5 text-odin-grey">Size</h2>
        <span className="flex-1" />
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="text-body cursor-pointer text-odin-grey hover:underline"
        >
          Which one fits you best?
        </button>
      </div>
      <div className="flex gap-3 max-lg:gap-2">
        {SIZE_ORDER.map((id) => (
          <SizeCard key={id} id={id} />
        ))}
      </div>

      {/* Warranty */}
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-h5 text-odin-grey">Protect Your Purchase</h2>
        <OptionRow
          role="checkbox"
          indicator="radio"
          selected
          title="2-Year Warranty"
          note="Included with every Glow+"
          aside="Included"
        />
        <OptionRow
          role="checkbox"
          indicator="check"
          selected={warranty}
          onClick={() => setWarranty(!warranty)}
          title={WARRANTY_ADDON.name}
          aside={money(WARRANTY_ADDON.price)}
        />
      </div>

      <Availability title={AVAILABILITY.title} note={AVAILABILITY.note} />
      <Checkout label={`Add to Cart: ${PRODUCT_NAME}, ${variantName(s)}, ${money(total)}`} total={total} onAdd={addToCart} />

      <TechnicalDetails items={TECH_ITEMS} />
    </div>
  );
}
