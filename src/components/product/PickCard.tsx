"use client";

import Image from "next/image";
import type { ReactNode } from "react";

// A picture card for a buy-box choice: the name, a photo, ticked spec lines, then its price. Dark when chosen.
// Used for the Niseko's chiller and the PureLight's red light panel. Layout follows the Vital+ setup picker
// the client referenced.

const Tick = () => (
  <svg aria-hidden width="12" height="12" viewBox="0 0 16 16" fill="none" className="mt-[3px] shrink-0">
    <path d="m3.5 8.25 3 3 6-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function PickCard({
  name,
  image,
  photo = false,
  specs,
  price,
  on,
  onClick,
  role = "radio",
  wide = false,
}: {
  name: string;
  image: string;
  /** true for a photo on its own backdrop (fills the frame); false for a cut-out, shown whole on white. */
  photo?: boolean;
  specs: string[];
  price: ReactNode;
  on: boolean;
  onClick: () => void;
  /** "checkbox" for an optional extra that can be ticked off again. */
  role?: "radio" | "checkbox";
  /** A lone choice across the full width: the photo on the left, the details beside it, a tick box. */
  wide?: boolean;
}) {
  if (wide)
    return (
      <button
        type="button"
        role={role}
        aria-checked={on}
        onClick={onClick}
        className={`flex w-full cursor-pointer items-stretch gap-4 rounded-[8px] border p-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-odin-grey motion-reduce:transition-none ${
          on ? "border-odin-grey bg-odin-grey text-odin-cream" : "border-line bg-white/60 text-odin-grey hover:border-muted"
        }`}
      >
        <span className="relative aspect-square w-[38%] max-w-[180px] shrink-0 overflow-hidden rounded-[6px] bg-white">
          <Image src={image} alt="" fill sizes="180px" className={photo ? "object-cover" : "object-contain p-[16%]"} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-3 py-1">
          <span className="flex items-start justify-between gap-3">
            <span className="text-h5">{name}</span>
            {/* A tick box: says this can be added and taken off. */}
            <span
              aria-hidden
              className={`flex size-5 shrink-0 items-center justify-center rounded-[4px] border ${on ? "border-odin-cream bg-odin-cream text-odin-grey" : "border-muted bg-white"}`}
            >
              {on && (
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                  <path d="m3.5 8.25 3 3 6-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </span>
          <ul className="flex flex-1 flex-col gap-1">
            {specs.map((line) => (
              <li key={line} className="flex gap-1.5 font-sans text-[13px] leading-[1.35]">
                <Tick />
                {line}
              </li>
            ))}
          </ul>
          <span className={`font-display text-[15px] font-medium tabular-nums ${on ? "text-odin-cream" : "text-odin-grey"}`}>{price}</span>
        </span>
      </button>
    );
  return (
    <button
      type="button"
      role={role}
      aria-checked={on}
      onClick={onClick}
      className={`flex h-full w-full cursor-pointer flex-col gap-3 rounded-[8px] border p-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-odin-grey motion-reduce:transition-none ${
        on ? "border-odin-grey bg-odin-grey text-odin-cream" : "border-line bg-white/60 text-odin-grey hover:border-muted"
      }`}
    >
      <span className="text-h5 pt-1 text-center">{name}</span>
      <span className="relative aspect-square w-full overflow-hidden rounded-[6px] bg-white">
        <Image src={image} alt="" fill sizes="240px" className={photo ? "object-cover" : "object-contain p-[16%]"} />
      </span>
      <ul className="flex flex-1 flex-col gap-1">
        {specs.map((line) => (
          <li key={line} className="flex gap-1.5 font-sans text-[13px] leading-[1.35]">
            <Tick />
            {line}
          </li>
        ))}
      </ul>
      <span className={`font-display text-[15px] font-medium tabular-nums ${on ? "text-odin-cream" : "text-odin-grey"}`}>{price}</span>
    </button>
  );
}

/** The cards side by side: two across, phones included (one across when `single`). `role` is "group" for optional extras. */
export function PickCards({
  label,
  role = "radiogroup",
  single = false,
  children,
}: {
  label: string;
  role?: "radiogroup" | "group";
  single?: boolean;
  children: ReactNode;
}) {
  return (
    <div role={role} aria-label={label} className={`grid gap-3 max-lg:gap-2 ${single ? "grid-cols-1" : "grid-cols-2"}`}>
      {children}
    </div>
  );
}
