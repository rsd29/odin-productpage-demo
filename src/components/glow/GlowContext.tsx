"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { BuyBarProvider } from "../product/BuyBarContext";
import { SIZES, WARRANTY_ADDON, type SizeId } from "./data";

/** Glow+ configuration. Each size has its own page and there's one finish, so only the add-on is chosen. */
type GlowState = {
  size: SizeId;
  /** The 5-year extended warranty add-on. */
  warranty: boolean;
  setWarranty: (v: boolean) => void;
  /** Sale price for the size plus add-ons. */
  total: number;
  /** The "Which one fits you best?" size comparison. */
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
};

const GlowContext = createContext<GlowState | null>(null);

export function GlowProvider({ size, children }: { size: SizeId; children: ReactNode }) {
  const [warranty, setWarranty] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const total = (SIZES[size].pricing.price ?? 0) + (warranty ? WARRANTY_ADDON.price : 0);
  return (
    <GlowContext.Provider value={{ size, warranty, setWarranty, total, compareOpen, setCompareOpen }}>
      <BuyBarProvider>{children}</BuyBarProvider>
    </GlowContext.Provider>
  );
}

export function useGlow() {
  const ctx = useContext(GlowContext);
  if (!ctx) throw new Error("useGlow must be used inside <GlowProvider>");
  return ctx;
}
