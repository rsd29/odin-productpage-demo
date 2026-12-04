"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart, type NewLine } from "../cart/CartContext";
import { Availability, Checkout } from "../product/BuyBox";
import { Gallery, type GalleryFrames } from "../product/Gallery";
import { StickyBuyBar } from "../product/StickyBar";
import { money } from "../product/data";
import { accessoryHref } from "../product/routes";
import { AccessoryImage } from "./AccessoryImage";
import type { Accessory, AccessoryOption } from "./data";

const Tick = () => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none" className="mt-[4px] shrink-0">
    <path d="m3.5 8.25 3 3 6-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Bought on its own, an accessory is its own line in the bag, with its photo and page (add-ons chosen in a
 * product's buy box stay attached to that product instead). No category, so the cart offers no warranty for it.
 */
function lineFor(a: Accessory, option: AccessoryOption | undefined, price: number): NewLine {
  return {
    id: `accessory:${a.id}${option ? `:${option.id}` : ""}`,
    name: a.name,
    variant: [a.subtitle, option?.label].filter(Boolean).join(" · ") || undefined,
    image: option?.image ?? a.image,
    href: accessoryHref(a.id),
    price,
    kind: "product",
  };
}

/**
 * An option as a card, in the same style as the sauna and ice bath size cards: the name, a line under it (the
 * price), then the photo across the bottom. The filter photos sit on a grey backdrop, so the strip behind
 * them carries the same top-to-bottom grey and the photo blends to the card's edges.
 */
function OptionCard({ o, selected, onSelect }: { o: AccessoryOption; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex min-w-0 flex-1 cursor-pointer flex-col items-start gap-1 overflow-hidden rounded-[6px] bg-white px-[18px] py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-odin-grey max-lg:px-3 max-lg:py-3 ${
        selected ? "border-[1.5px] border-odin-grey" : "border border-line hover:border-muted"
      }`}
    >
      <span className="text-h5 text-odin-grey">{o.label}</span>
      <span className="text-body mb-2 tabular-nums text-muted max-lg:text-[13px]">{o.price === undefined ? "Price TBC" : money(o.price)}</span>
      <span className="relative -mx-[18px] -mb-4 mt-auto h-[145px] w-[calc(100%+36px)] shrink-0 overflow-hidden bg-[linear-gradient(#d9dde0,#f0f1f1)] max-lg:-mx-3 max-lg:-mb-3 max-lg:h-[90px] max-lg:w-[calc(100%+24px)]">
        {/* Sides feathered so the photo's square edges melt into the strip. */}
        <Image
          src={o.image}
          alt=""
          fill
          sizes="160px"
          className="object-contain [mask-image:linear-gradient(to_right,transparent,#000_30%,#000_70%,transparent)]"
        />
      </span>
    </button>
  );
}

/**
 * The top of an accessory's page: the gallery (the chosen option's photo first), then the name and what it
 * fits, who buys from us, the price, the description, the options, delivery and Add to Cart.
 */
export function AccessoryHero({ accessory: a }: { accessory: Accessory }) {
  const options = a.options?.values;
  const [chosen, setChosen] = useState(options?.[0].id);
  const option = options?.find((o) => o.id === chosen);
  const price = option ? option.price : a.price;
  const { add } = useCart();
  const onAdd = price === undefined ? undefined : () => add([lineFor(a, option, price)]);

  const sets = options
    ? Object.fromEntries(options.map((o) => [o.id, [o.image, ...a.gallery]]))
    : { main: [a.image, ...a.gallery] };
  const frames: GalleryFrames = Object.fromEntries(Object.entries(a.ratios ?? {}).map(([src, ratio]) => [src, { ratio }]));
  const detail = [a.subtitle, option?.label].filter(Boolean).join(" · ");

  return (
    <>
      <StickyBuyBar name={a.name} detail={detail || "Accessory"} pricing={{ price, save: 0 }} onAdd={onAdd} />
      <div className="flex items-start gap-16 max-xl:gap-10 max-lg:flex-col max-lg:items-stretch max-lg:gap-8">
        {options || a.gallery.length ? (
          <Gallery sets={sets} current={chosen ?? "main"} frames={frames} />
        ) : (
          // One photo: shown whole in a plain square, with no thumbnail rail.
          <div className="relative aspect-square w-[min(52%,680px)] shrink-0 overflow-hidden rounded-[8px] border border-line max-lg:w-full">
            <AccessoryImage accessory={a} sizes="(min-width: 1024px) 680px, 100vw" />
          </div>
        )}

        <div className="@container flex min-w-0 flex-1 flex-col gap-[18px]">
          <div className="flex flex-col gap-2">
            <h1 className="text-product-title text-odin-grey">{a.name}</h1>
            {a.subtitle && <p className="text-h4 text-odin-grey">{a.subtitle}</p>}
          </div>
          <p className="text-body text-muted">Trusted by 30,000+ Australians</p>
          <p className="text-h2 tabular-nums text-odin-grey">{price === undefined ? "Price TBC" : money(price)}</p>
          <p className="text-body text-muted">{a.description}</p>

          {a.points && (
            <ul className="flex flex-col gap-2">
              {a.points.map((p) => (
                <li key={p} className="text-body flex gap-2.5 text-odin-grey">
                  <Tick />
                  {p}
                </li>
              ))}
            </ul>
          )}

          {options && a.options && (
            <>
              <div className="h-px w-full bg-line" />
              <h2 id={`${a.id}-options`} className="text-h5 text-odin-grey">
                {a.options.label}
              </h2>
              {/* Laid out as the size selector: the cards always fit across, phones included. */}
              <div role="radiogroup" aria-labelledby={`${a.id}-options`} className="flex gap-3 max-lg:gap-2">
                {options.map((o) => (
                  <OptionCard key={o.id} o={o} selected={o.id === chosen} onSelect={() => setChosen(o.id)} />
                ))}
              </div>
            </>
          )}

          <Availability note={"In stock and ready to ship. Fast delivery, Australia‑wide."} />
          <Checkout
            label={`Add to Cart: ${a.name}${detail ? `, ${detail}` : ""}${price === undefined ? "" : `, ${money(price)}`}`}
            total={price}
            onAdd={onAdd}
            unavailable={price === undefined ? "Price to be confirmed" : undefined}
          />
        </div>
      </div>
    </>
  );
}
