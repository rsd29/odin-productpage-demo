"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/Button";
import { AfterpayMark } from "../ui/PaymentMarks";
import { CampaignBadge } from "../ui/CampaignBadge";
import { money } from "../product/data";
import { SHOP_BY_NEED } from "./catalog";
import { MAX_QTY, useCart, type CartLine } from "./CartContext";

// Figma: "ODIN Cart drawer (desktop, open)" (4095:331) and the empty bag state (4092:570), built with the
// site's tokens. A 440px panel from the right (full width on phones): pinned header and footer, the
// lines and suggestions scroll between them.

const EXPRESS = [
  { label: "Apple Pay", src: "/figma/shared/pay-3.png", w: 40, h: 22 },
  { label: "Google Pay", src: "/figma/shared/pay-5.png", w: 42, h: 22 },
  { label: "PayPal", src: "/figma/shared/pay-4.png", w: 34, h: 18 },
];

const Tick = () => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
    <path d="m3.5 8.25 3 3 6-6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A round tick for the services block: filled when the service is on. Follows its checkbox's focus. */
const ServiceTick = ({ on }: { on: boolean }) => (
  <span
    aria-hidden
    className={`mt-[1px] flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-odin-grey ${
      on ? "border-odin-grey bg-odin-grey text-odin-cream" : "border-muted bg-white text-transparent"
    }`}
  >
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <path d="m3.5 8.25 3 3 6-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const percentOff = (l: CartLine) => (l.compareAt ? Math.round((1 - l.price / l.compareAt) * 100) : 0);

/** `more`: another add-on of the same product follows, so the divider waits until the group ends. */
function Line({ line, more }: { line: CartLine; more: boolean }) {
  const { setQty, remove } = useCart();
  const off = percentOff(line);

  // Add-ons (warranties, filters): a compact row, with no photo or quantity stepper.
  if (line.kind === "accessory") {
    return (
      <li className={`flex items-center gap-3 pb-3 ${more ? "" : "border-b border-line pb-5"}`}>
        <ServiceTick on />
        <p className="text-body min-w-0 flex-1 text-odin-grey">
          {line.name}
          {line.qty > 1 && <span className="text-muted"> × {line.qty}</span>}
        </p>
        <p className="whitespace-nowrap font-display text-[16px] font-medium tabular-nums text-odin-grey">{money(line.price * line.qty)}</p>
        <button
          type="button"
          onClick={() => remove(line.id)}
          className="text-body cursor-pointer text-[13px] text-muted underline-offset-4 hover:text-odin-grey hover:underline"
        >
          Remove
        </button>
      </li>
    );
  }

  return (
    <li className={`flex gap-4 py-5 first:pt-0 ${more ? "pb-4" : "border-b border-line"}`}>
      <a
        href={line.href ?? "#"}
        className="relative size-[112px] shrink-0 overflow-hidden rounded-[8px] bg-warm-off-white max-sm:size-[96px]"
        tabIndex={line.href ? 0 : -1}
        aria-hidden={!line.href}
      >
        {line.image ? (
          <Image src={line.image} alt="" fill sizes="112px" className="object-contain p-1.5" />
        ) : (
          // Accessories have no photo: a quiet tile with a plus mark.
          <span className="flex size-full items-center justify-center text-muted">
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
              <path d="M10 4v12M4 10h12" />
            </svg>
          </span>
        )}
      </a>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-3">
          <p className="text-h5 text-odin-grey">{line.name}</p>
          <p className="whitespace-nowrap font-display text-[19px] font-medium leading-[1.2] tabular-nums text-odin-grey">{money(line.price * line.qty)}</p>
        </div>
        {line.variant && <p className="text-body text-[13px] text-muted">{line.variant}</p>}
        {line.compareAt && (
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <s className="text-muted decoration-[1.2px]">{money(line.compareAt * line.qty)}</s>
            {/* The product pages' campaign badge, naming the campaign. */}
            {off > 0 && <CampaignBadge campaign="Black Friday" discount={`−${off}%`} />}
          </div>
        )}
        {line.kind === "product" && <p className="text-body text-[13px] text-muted">In stock. Ships next business day.</p>}

        <div className="mt-2 flex items-center gap-4">
          <div className="flex h-9 items-center rounded-full border border-line">
            <button
              type="button"
              onClick={() => setQty(line.id, line.qty - 1)}
              aria-label={line.qty === 1 ? `Remove ${line.name}` : `Decrease quantity of ${line.name}`}
              className="flex size-9 cursor-pointer items-center justify-center text-odin-grey hover:opacity-60"
            >
              −
            </button>
            <span className="text-label-md w-5 text-center tabular-nums text-odin-grey" aria-live="polite">
              <span className="sr-only">Quantity </span>
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(line.id, line.qty + 1)}
              disabled={line.qty >= MAX_QTY}
              aria-label={`Increase quantity of ${line.name}`}
              className="flex size-9 cursor-pointer items-center justify-center text-odin-grey hover:opacity-60 disabled:cursor-default disabled:opacity-30"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(line.id)}
            className="text-body cursor-pointer text-[13px] text-muted underline-offset-4 hover:text-odin-grey hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

function EmptyBag({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="flex flex-col gap-6 py-2">
      <div className="flex flex-col gap-2">
        <p className="text-h3 text-odin-grey">Your bag is empty.</p>
        <p className="text-body text-muted">Not sure where to start? Shop by what you need.</p>
      </div>
      <ul className="grid grid-cols-3 gap-3">
        {SHOP_BY_NEED.map((s) => (
          <li key={s.label}>
            <a href={s.href} onClick={onNavigate} className="group flex flex-col gap-2">
              <span className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-warm-off-white">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="130px"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </span>
              <span className="text-label-md text-odin-grey">{s.label} →</span>
              <span className="text-body -mt-1 text-[12px] text-muted">{s.note}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-body text-muted">
        Or talk to a Team on <span className="font-medium text-odin-grey">1300 423 428</span>, Mon–Sat.
      </p>
    </div>
  );
}

export function CartDrawer() {
  const { lines, count, subtotal, savings, open, closeCart, lastAdded, undoAdd, dismissAdded } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [checkoutNote, setCheckoutNote] = useState(false);

  // Open and close the native dialog with the cart state (it traps focus, and Esc closes it).
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setCheckoutNote(false);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  // Freeze the page behind the drawer.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  // The "Added to your bag" note settles after a few seconds (the bag stays as it is).
  useEffect(() => {
    if (!lastAdded) return;
    const t = window.setTimeout(dismissAdded, 8000);
    return () => window.clearTimeout(t);
  }, [lastAdded, dismissAdded]);

  return (
    <dialog
      ref={ref}
      aria-label={`Your bag, ${count} ${count === 1 ? "item" : "items"}`}
      onClose={closeCart}
      onClick={(e) => e.target === e.currentTarget && closeCart()}
      data-lenis-prevent
      className="cart-drawer m-0 h-[calc(var(--dvh)*100)] max-h-none w-[560px] max-w-full bg-white p-0 shadow-[-12px_0_40px_rgba(0,0,0,0.18)]"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <header className="flex flex-col gap-3 border-b border-line px-6 pb-4 pt-5 max-sm:px-5">
          <div className="flex items-center gap-2">
            <h2 className="text-h4 flex-1 text-odin-grey">
              Your bag <span className="text-muted tabular-nums">({count})</span>
            </h2>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close bag"
              autoFocus
              className="-mr-2 flex size-10 cursor-pointer items-center justify-center rounded-full text-odin-grey hover:bg-warm-off-white"
            >
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 4l10 10M14 4 4 14" />
              </svg>
            </button>
          </div>
          {count > 0 && (
            <>
              <p className="text-body flex items-center gap-2 text-[13px] text-odin-grey">
                <Tick />
                <span>
                  <span className="font-medium">Free metro delivery</span> unlocked
                </span>
              </p>
              <div aria-hidden className="h-1 rounded-full bg-odin-grey" />
            </>
          )}
        </header>

        {/* Body: scrolls between the pinned header and footer. */}
        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-6 py-5 max-sm:px-5">
          {lastAdded && (
            <div role="status" className="flex items-center gap-3 rounded-[8px] bg-warm-off-white px-4 py-3 text-odin-grey">
              <Tick />
              <p className="text-label-md flex-1">Added to your bag</p>
              <button type="button" onClick={undoAdd} className="text-body cursor-pointer text-[13px] underline underline-offset-4 hover:opacity-70">
                Undo
              </button>
            </div>
          )}

          {count === 0 ? (
            <EmptyBag onNavigate={closeCart} />
          ) : (
            <>
              <ul className="flex flex-col">
                {lines.map((l, i) => (
                  <Line key={l.id} line={l} more={lines[i + 1]?.parent !== undefined && lines[i + 1].parent === (l.parent ?? l.id)} />
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Footer: pinned. */}
        {count > 0 && (
          <footer className="flex flex-col gap-3 border-t border-line bg-white px-6 pb-5 pt-4 max-sm:px-5 max-sm:pb-[max(20px,env(safe-area-inset-bottom))]">
            <div className="text-body flex flex-col gap-1 text-[13px] text-muted">
              <p>
                {savings > 0 && (
                  <>
                    You’re saving <span className="font-medium text-odin-grey">{money(savings)}</span>.{" "}
                  </>
                )}
              </p>
              {/* The payment providers as their logos, as in the buy box. */}
              <p className="flex flex-wrap items-center gap-x-[6px] gap-y-1">
                <span>Pay over time with</span>
                <AfterpayMark height={13} />
                <span>or</span>
                <Image src="/brand/humm.svg" alt="humm" width={61} height={13} className="h-[13px] w-auto" />
                <span>at checkout.</span>
              </p>
            </div>
            {/* Same build as the product pages' Add to Cart: label left, total right of a divider. */}
            <Button
              className="h-14 w-full justify-between! gap-4 px-6 py-0"
              aria-label={`Checkout, ${money(subtotal)}`}
              onClick={() => setCheckoutNote(true)}
            >
              <span className="font-display text-[16px] font-medium leading-none">Checkout</span>
              <span className="border-l border-odin-cream/30 pl-5 font-display text-[20px] font-medium leading-none tabular-nums text-odin-cream">
                {money(subtotal)}
              </span>
            </Button>
            <div className="grid grid-cols-3 gap-2">
              {EXPRESS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  aria-label={`Pay with ${p.label}`}
                  onClick={() => setCheckoutNote(true)}
                  className="flex h-10 cursor-pointer items-center justify-center rounded-[8px] border border-line hover:border-muted"
                >
                  <Image src={p.src} alt="" width={p.w} height={p.h} />
                </button>
              ))}
            </div>
            {checkoutNote && (
              <p role="status" className="text-body rounded-[6px] bg-warm-off-white px-3 py-2 text-[13px] text-odin-grey">
                Checkout isn’t connected in this demo. Your bag is saved on this device.
              </p>
            )}
          </footer>
        )}
      </div>
    </dialog>
  );
}
