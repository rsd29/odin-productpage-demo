"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/** Shared by every product page: where the buy box's CTA is, and whether the floating buy bar is up. */
type BuyBarState = {
  /** The buy-box CTA; the sticky bar appears once it scrolls out of view. */
  ctaEl: HTMLElement | null;
  setCtaEl: (el: HTMLElement | null) => void;
  /** Whether the sticky buy bar is showing (other sticky UI offsets below it). */
  stickyBarVisible: boolean;
  setStickyBarVisible: (v: boolean) => void;
};

const BuyBarContext = createContext<BuyBarState | null>(null);

export function BuyBarProvider({ children }: { children: ReactNode }) {
  const [ctaEl, setCtaEl] = useState<HTMLElement | null>(null);
  const [stickyBarVisible, setStickyBarVisible] = useState(false);
  return (
    <BuyBarContext.Provider value={{ ctaEl, setCtaEl, stickyBarVisible, setStickyBarVisible }}>
      {children}
    </BuyBarContext.Provider>
  );
}

export function useBuyBar() {
  const ctx = useContext(BuyBarContext);
  if (!ctx) throw new Error("useBuyBar must be used inside <BuyBarProvider>");
  return ctx;
}
