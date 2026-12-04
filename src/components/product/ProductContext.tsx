"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { BuyBarProvider } from "./BuyBarContext";
import { NEEDS_CHILLER, type AddonId, type ChillerId, type Finish, type SizeId } from "./data";
import { finishFromUrl, writeFinishToUrl } from "./routes";

/**
 * Niseko Ice Bath configuration. Each size has its own page, so the size is fixed by the page; the other
 * sizes are links. The floating buy bar's state lives in BuyBarContext (shared by all products).
 */
type ProductState = {
  size: SizeId;
  finish: Finish;
  setFinish: (finish: Finish) => void;
  /** With the 1HP chiller (to start), or the tub only. */
  chiller: ChillerId;
  setChiller: (c: ChillerId) => void;
  addons: Set<AddonId>;
  toggleAddon: (id: AddonId) => void;
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
};

const ProductContext = createContext<ProductState | null>(null);

/** The query only changes through setFinish, which tracks its own state, so there's nothing to subscribe to. */
const noSubscribe = () => () => {};

export function ProductProvider({ size, children }: { size: SizeId; children: ReactNode }) {
  // The colour opens on the one chosen on the collection page (?finish=black); picking one here wins after
  // that. The URL is read on the client only, since the page is prerendered without the query.
  const urlFinish = useSyncExternalStore(noSubscribe, finishFromUrl, () => null);
  const [chosen, setChosen] = useState<Finish | null>(null);
  const finish = chosen ?? urlFinish ?? "Red Cedar";
  const [chiller, setChillerState] = useState<ChillerId>("1hp");
  const [addons, setAddons] = useState<Set<AddonId>>(() => new Set());
  const [compareOpen, setCompareOpen] = useState(false);

  const setFinish = (f: Finish) => {
    setChosen(f);
    writeFinishToUrl(f);
  };

  // Choosing the tub only drops the add-ons that need a chiller.
  const setChiller = (c: ChillerId) => {
    setChillerState(c);
    if (c === "tub") setAddons((prev) => new Set([...prev].filter((a) => !NEEDS_CHILLER.includes(a))));
  };

  const toggleAddon = (id: AddonId) =>
    setAddons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ProductContext.Provider
      value={{ size, finish, setFinish, chiller, setChiller, addons, toggleAddon, compareOpen, setCompareOpen }}
    >
      <BuyBarProvider>{children}</BuyBarProvider>
    </ProductContext.Provider>
  );
}

export function useProduct() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProduct must be used inside <ProductProvider>");
  return ctx;
}
