"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useRouter } from "next/navigation";
import { nisekoHref } from "./routes";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "../ui/Button";
import { CampaignBadge } from "../ui/CampaignBadge";
import { FINISHES, SIZES, SIZE_ORDER, dims, imageFor, money, priceLabel, type Pricing, type SizeId } from "./data";
import { useProduct } from "./ProductContext";
import { SizeCutout } from "./SizeCutout";

const ROWS: [string, (id: SizeId) => ReactNode][] = [
  ["Best for", (id) => SIZES[id].description],
  ["Size", (id) => dims(SIZES[id])],
  ["Capacity", (id) => SIZES[id].capacity ?? "TBC"],
  ["Finishes", () => FINISHES.join(", ")],
  ["Chiller", () => "1HP, or tub only"],
  ["Temperature", () => "3°C – 35°C"],
  ["Pump", () => "23 L/min high-flow"],
  ["You save", (id) => <SaveChips p={SIZES[id].withChiller} />],
];

/** Same save chips as the buy box (stacked on phones, where the columns are narrow). */
export function SaveChips({ p }: { p: Pricing }) {
  return (
    <CampaignBadge
      campaign={`Save ${money(p.save)}`}
      discount={p.discountPct ? `−${p.discountPct}%` : undefined}
      className="self-start max-lg:flex-col"
    />
  );
}

/** The Niseko's size comparison, opened from "Which one fits you best?". */
export function CompareSizesModal() {
  const { compareOpen, setCompareOpen, size, finish } = useProduct();
  const router = useRouter();
  return (
    <CompareSizesDialog
      open={compareOpen}
      onClose={() => setCompareOpen(false)}
      title="Niseko Ice Bath Sizes"
      intro="You’re pursuing greatness. Demand a recovery space that can keep up."
      columns={SIZE_ORDER.map((id) => ({
        id,
        name: `Niseko ${SIZES[id].name}`,
        choose: `Choose ${SIZES[id].name}`,
        pricing: SIZES[id].withChiller,
        // Same framing and relative scale as the size cards in the buy box.
        image: <SizeCutout id={id} src={imageFor(SIZES[id], finish)} sizes="220px" />,
      }))}
      rows={ROWS.map(([label, value]) => [label, (id) => value(id as SizeId)])}
      selected={size}
      // Each size is its own page: choosing another opens it, in the same colour.
      onChoose={(id) => id !== size && router.push(nisekoHref(id as SizeId, finish), { scroll: false })}
    />
  );
}

export type CompareColumn = {
  id: string;
  name: string;
  /** Button label, e.g. "Choose Solo". */
  choose: string;
  pricing: Pricing;
  /** Fills the column's image box (positioned parent, rounded and clipped). */
  image: ReactNode;
};

/** Size comparison modal for any product: a column per size, a row per spec, and a choose button each. */
export function CompareSizesDialog({
  open,
  onClose,
  title,
  intro,
  columns,
  rows,
  selected,
  onChoose,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  intro: string;
  columns: CompareColumn[];
  rows: [string, (id: string) => ReactNode][];
  selected: string;
  onChoose: (id: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Freeze the page behind the modal.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const choose = (id: string) => {
    onChoose(id);
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="compare-title"
      data-lenis-prevent
      className="m-auto max-h-[calc(var(--dvh)*100-32px)] w-[940px] max-w-[calc(100vw/var(--zoom)-32px)] overflow-y-auto overscroll-contain rounded-[8px] bg-white p-0 shadow-[0_24px_64px_rgba(0,0,0,0.2)] modal-fade"
    >
      <div className="flex flex-col gap-7 px-12 py-10 max-lg:gap-5 max-lg:px-5 max-lg:py-6">
        <div className="flex items-start gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h2 id="compare-title" className="text-h2 text-odin-grey">
              {title}
            </h2>
            <p className="text-body text-muted">{intro}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-warm-off-white"
          >
            <Image src="/figma/compare/close.svg" alt="" width={20} height={20} />
          </button>
        </div>

        <div className="flex items-start gap-6 max-lg:gap-3">
          <div className="w-[160px] shrink-0 max-lg:hidden" />
          {columns.map((c) => (
            <div key={c.id} className="flex min-w-0 flex-1 flex-col gap-[10px]">
              {/* Phones: a 22px strip above the 90px image holds the SELECTED pill, so it never covers the product. */}
              <div className="relative h-[150px] w-full max-lg:h-[112px]">
                <div className="absolute inset-x-0 bottom-0 top-0 overflow-hidden rounded-[8px] max-lg:top-[22px]">{c.image}</div>
                {selected === c.id && (
                  <span className="text-label-sm absolute left-[10px] top-[10px] rounded-[4px] bg-odin-grey px-2 py-1 text-odin-cream max-lg:left-0 max-lg:top-0 max-lg:px-[6px] max-lg:py-[3px] max-lg:text-[10px]">
                    SELECTED
                  </span>
                )}
              </div>
              <p className="text-h3 text-odin-grey">{c.name}</p>
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-h4 text-odin-grey">{priceLabel(c.pricing)}</span>
                {c.pricing.compareAt && <s className="text-price text-muted">{money(c.pricing.compareAt)}</s>}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col border-b border-line">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center gap-6 border-t border-line py-3 max-lg:flex-wrap max-lg:gap-x-3 max-lg:gap-y-1">
              <span className="text-body w-[160px] shrink-0 text-muted max-lg:w-full max-lg:text-[12px]">{label}</span>
              {columns.map((c) => (
                <div key={c.id} className="text-body flex min-w-0 flex-1 text-odin-grey max-lg:text-[13px] max-lg:leading-[1.4]">
                  {value(c.id)}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-start gap-6 max-lg:gap-3">
          <div className="w-[160px] shrink-0 max-lg:hidden" />
          {/* Desktop: each pill a touch shorter than its column, left-aligned under the image. */}
          {columns.map((c) => (
            <div key={c.id} className="flex min-w-0 flex-1">
              <Button
                variant={selected === c.id ? "primary" : "secondary"}
                className="min-h-11 w-[85%] min-w-0 px-4 py-2 max-lg:w-full max-lg:px-1 max-lg:py-2 max-lg:text-[12px]"
                onClick={() => choose(c.id)}
              >
                {c.choose}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}
