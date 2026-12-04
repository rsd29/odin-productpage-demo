"use client";

import Link from "next/link";
import { FeatureIcon } from "../ui/FeatureIcon";
import { purelightHref } from "../product/routes";
import { Availability, Checkout, OptionRow, PriceBlock } from "../product/BuyBox";
import { FinishPicker } from "../product/FinishSelector";
import { Gallery } from "../product/Gallery";
import { StickyBuyBar } from "../product/StickyBar";
import { TechnicalDetails } from "../product/TechnicalDetails";
import { money, priceLabel } from "../product/data";
import {
  GALLERY_FRAMES,
  HEATERS,
  HERO_FEATURES,
  PRODUCT_NAME,
  RED_LIGHT_ADDONS,
  SIZES,
  SIZE_ORDER,
  WARRANTY_ADDON,
  galleryKey,
  gallerySets,
  pricingFor,
  redLightById,
  variantName,
  type SizeId,
} from "./data";
import { TECH_ITEMS } from "./details";
import { PureLightCutout } from "./PureLightCutout";
import { usePureLight } from "./PureLightContext";
import { useCart } from "../cart/CartContext";
import { accessoryLine, purelightLine } from "../cart/catalog";
import { Breadcrumb } from "../product/Breadcrumb";
import { PickCard, PickCards } from "../product/PickCard";
import { HEATER_COLLECTION, SAUNA_COLLECTIONS } from "../product/routes";

/** Adds the PureLight as configured (size, heater, finish), plus any ticked add-ons, to the bag. */
function useAddPureLight() {
  const { size, finish, heater, warranty, redLight } = usePureLight();
  const panel = redLightById(redLight);
  const { add } = useCart();
  // A setup without a price yet (DualCore, Traditional) can't be added.
  if (pricingFor(SIZES[size], heater).price === undefined) return undefined;
  return () =>
    add([
      purelightLine(size, finish, heater),
      ...(panel ? [accessoryLine(`everglow-${panel.id}`, panel.name, panel.price, "sauna")] : []),
      ...(warranty ? [accessoryLine("sauna-warranty", WARRANTY_ADDON.name, WARRANTY_ADDON.price, "sauna")] : []),
    ]);
}

/** The breadcrumb names the collection for the chosen heater (Infrared, DualCore or Traditional Saunas). */
export function PureLightBreadcrumb({ size }: { size: SizeId }) {
  const { heater } = usePureLight();
  const c = SAUNA_COLLECTIONS[HEATER_COLLECTION[heater]];
  return <Breadcrumb category={{ label: c.label, href: c.href }} current={`PureLight ${SIZES[size].name}`} />;
}

/** The gallery switches with the finish and heater (each size has its own page, so its own photos). */
export function PureLightGallery() {
  const { size, finish, heater } = usePureLight();
  return <Gallery sets={gallerySets(size)} current={galleryKey(finish, heater)} frames={GALLERY_FRAMES} />;
}

export function PureLightStickyBar() {
  const { size, finish, heater, warranty, redLight } = usePureLight();
  const onAdd = useAddPureLight();
  const s = SIZES[size];
  return (
    <StickyBuyBar
      name={PRODUCT_NAME}
      detail={variantName(s, finish, heater)}
      pricing={pricingFor(s, heater)}
      extra={(warranty ? WARRANTY_ADDON.price : 0) + (redLightById(redLight)?.price ?? 0)}
      onAdd={onAdd}
    />
  );
}

/**
 * A size, linking to that size's own page in the chosen colour. Cut-outs on white, drawn to scale (like the
 * collection cards). The current page's size is outlined.
 */
function SizeCard({ id }: { id: SizeId }) {
  const { size, finish, heater } = usePureLight();
  const s = SIZES[id];
  const selected = size === id;
  return (
    <Link
      href={purelightHref(id, finish, heater)}
      scroll={false}
      aria-current={selected ? "page" : undefined}
      className={`flex min-w-0 flex-1 flex-col items-start gap-1 overflow-hidden rounded-[6px] bg-white px-[18px] pt-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-odin-grey max-lg:px-3 max-lg:pt-3 ${
        selected ? "border-[1.5px] border-odin-grey" : "border border-line hover:border-muted"
      }`}
    >
      <span className="text-h5 text-odin-grey">{s.name}</span>
      <span className="text-body mb-2 text-muted max-lg:text-[13px]">{s.bestFor}</span>
      <span className="relative mt-auto h-[170px] w-full shrink-0 max-lg:h-[120px]">
        <PureLightCutout id={id} finish={finish} sizes="(min-width: 1024px) 260px, 40vw" />
      </span>
    </Link>
  );
}

/** The red light panel: an optional extra, as a picture card like the Niseko's chillers, laid across the full
 * width as it's the only one. Click to add it, click again to take it off. */
function RedLightPicker() {
  const { redLight, setRedLight } = usePureLight();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        <h2 className="text-h5 text-odin-grey">Add Red Light Therapy</h2>
        <span className="text-body text-muted">Optional</span>
      </div>
      <PickCards label="Red light panel" role="group" single={RED_LIGHT_ADDONS.length === 1}>
        {RED_LIGHT_ADDONS.map((r) => (
          <PickCard
            key={r.id}
            role="checkbox"
            wide={RED_LIGHT_ADDONS.length === 1}
            name={r.label}
            image={r.image}
            photo
            specs={r.specs}
            price={`+${money(r.price)}`}
            on={redLight === r.id}
            onClick={() => setRedLight(redLight === r.id ? null : r.id)}
          />
        ))}
      </PickCards>
    </div>
  );
}

/** Heater setup: one row each, with its price (or "Price TBC" until confirmed). */
function HeaterPicker() {
  const { size, heater, setHeater } = usePureLight();
  return (
    <div className="flex flex-col gap-[10px]" role="radiogroup" aria-label="Heater">
      <h2 className="text-h5 text-odin-grey">Heater</h2>
      {HEATERS.map((h) => (
        <OptionRow
          key={h.id}
          role="radio"
          indicator="radio"
          selected={heater === h.id}
          onClick={() => setHeater(h.id)}
          title={h.name}
          note={h.note}
          aside={priceLabel(pricingFor(SIZES[size], h.id))}
        />
      ))}
    </div>
  );
}

export function PureLightBuyBox() {
  const { size, finish, setFinish, heater, redLight, warranty, setWarranty, total, setCompareOpen } = usePureLight();
  const addToCart = useAddPureLight();
  const s = SIZES[size];
  const p = pricingFor(s, heater);

  return (
    <div className="@container flex min-w-0 flex-1 flex-col gap-[18px]">
      <h1 className="text-product-title text-odin-grey">
        {PRODUCT_NAME} <span className="whitespace-nowrap">– {s.name}</span>
      </h1>

      <p className="text-body text-muted">
        An outdoor sauna in Canadian red cedar or black, with infrared, DualCore or traditional heat and
        personalised control, for a ritual that feels considered in every detail.
      </p>

      <PriceBlock pricing={p} />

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

      <FinishPicker finish={finish} onChange={setFinish} />

      <HeaterPicker />

      <RedLightPicker />

      {/* Warranty */}
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-h5 text-odin-grey">Protect Your Purchase</h2>
        <OptionRow
          role="checkbox"
          indicator="radio"
          selected
          title="2-Year Warranty"
          note="Included with every PureLight"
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

      <Availability />
      <Checkout
        label={`Add to Cart: ${PRODUCT_NAME}, ${variantName(s, finish, heater)}${redLight ? ` with ${redLightById(redLight)?.name}` : ""}${total !== undefined ? `, ${money(total)}` : ""}`}
        total={total}
        onAdd={addToCart}
        unavailable={total === undefined ? "Price to be confirmed" : undefined}
      />

      <TechnicalDetails items={TECH_ITEMS} />
    </div>
  );
}
