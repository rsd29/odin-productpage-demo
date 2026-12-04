"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

/** A main product line (a sauna or ice bath), or an accessory such as a filter or extended warranty. */
export type CartLine = {
  /** Unique per product + configuration, so adding the same thing twice raises its quantity. */
  id: string;
  name: string;
  /** The chosen options, e.g. "Solo + 1HP Chiller · Red Cedar". */
  variant?: string;
  image?: string;
  href?: string;
  price: number;
  compareAt?: number;
  qty: number;
  kind: "product" | "accessory";
  /** Lets the cart suggest the other half of the hot/cold ritual, and the right add-ons. */
  category?: "sauna" | "ice-bath";
  /** For an add-on: the id of the product line it was bought with. It shows under that product, can't
   *  outnumber it, and leaves the bag with it. */
  parent?: string;
};

export type NewLine = Omit<CartLine, "qty"> & { qty?: number };

/** Upper bound per line: these are big items, and it guards against runaway taps. */
export const MAX_QTY = 5;
const STORAGE_KEY = "odin-cart-v1";

// ---------------------------------------------------------------------------------------------------
// The bag lives in a small external store, saved to localStorage. The server (and the first client
// render) sees an empty bag; useSyncExternalStore then swaps in the saved one without a hydration error.

const EMPTY: CartLine[] = [];
let current: CartLine[] | null = null;
const listeners = new Set<() => void>();

function load(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? tidy((parsed as CartLine[]).filter((l) => l && typeof l.id === "string" && l.qty > 0)) : [];
  } catch {
    return [];
  }
}

const getSnapshot = () => (current ??= load());
const getServerSnapshot = () => EMPTY;

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the bag: pick it up here too.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    current = load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: CartLine[]) {
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked (private windows); the bag still works for this visit.
  }
  listeners.forEach((l) => l());
}

/**
 * Keeps add-ons attached to their product: an add-on whose product has gone leaves too, and none can
 * outnumber its product (one warranty per sauna).
 */
function tidy(lines: CartLine[]): CartLine[] {
  const qtyOf = new Map(lines.filter((l) => l.kind === "product").map((l) => [l.id, l.qty]));
  return lines.flatMap((l) => {
    if (l.kind === "product") return [l];
    const max = l.parent ? qtyOf.get(l.parent) : undefined;
    if (!max) return [];
    return [l.qty > max ? { ...l, qty: max } : l];
  });
}

// ---------------------------------------------------------------------------------------------------

type CartState = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  /** Total saved against was prices. */
  savings: number;
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  /** Adds lines (merging with matching ones) and opens the cart with an "Added" note that can be undone. */
  add: (lines: NewLine[], options?: { open?: boolean }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  /** The last add, while its "Added to your bag" note is showing. */
  lastAdded: string[] | null;
  undoAdd: () => void;
  /** Hides the "Added" note and makes the last add final. */
  dismissAdded: () => void;
};

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string[] | null>(null);
  /** The bag as it was before the last add, so Undo restores it exactly. */
  const beforeAdd = useRef<CartLine[] | null>(null);

  const add = useCallback<CartState["add"]>((incoming, options) => {
    const prev = getSnapshot();
    beforeAdd.current = prev;
    const next = prev.map((l) => ({ ...l }));
    // Add-ons in a batch belong to the product added with them, so each gets its own line under it.
    const parent = incoming.find((l) => l.kind === "product")?.id;
    const added: string[] = [];
    for (const raw of incoming) {
      const line = raw.kind === "accessory" && parent ? { ...raw, id: `${parent}+${raw.id}`, parent } : raw;
      const qty = line.qty ?? 1;
      const existing = next.find((l) => l.id === line.id);
      if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty);
      else {
        // An add-on goes straight after its product (and that product's other add-ons).
        const at = line.parent ? next.findLastIndex((l) => l.id === line.parent || l.parent === line.parent) + 1 : next.length;
        next.splice(at || next.length, 0, { ...line, qty: Math.min(MAX_QTY, qty) });
      }
      added.push(line.id);
    }
    write(tidy(next));
    setLastAdded(added);
    if (options?.open !== false) setOpen(true);
  }, []);

  /** Any other change makes the last add final. */
  const settle = useCallback(() => {
    beforeAdd.current = null;
    setLastAdded(null);
  }, []);

  const undoAdd = useCallback(() => {
    if (beforeAdd.current) write(beforeAdd.current);
    settle();
  }, [settle]);

  const setQty = useCallback(
    (id: string, qty: number) => {
      settle();
      const prev = getSnapshot();
      write(tidy(qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))));
    },
    [settle],
  );

  const remove = useCallback(
    (id: string) => {
      settle();
      write(tidy(getSnapshot().filter((l) => l.id !== id)));
    },
    [settle],
  );

  const closeCart = useCallback(() => {
    setOpen(false);
    settle();
  }, [settle]);

  const value = useMemo<CartState>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const savings = lines.reduce((n, l) => n + (l.compareAt ? (l.compareAt - l.price) * l.qty : 0), 0);
    return {
      lines,
      count,
      subtotal,
      savings,
      open,
      openCart: () => setOpen(true),
      closeCart,
      add,
      setQty,
      remove,
      lastAdded,
      undoAdd,
      dismissAdded: settle,
    };
  }, [lines, open, closeCart, add, setQty, remove, lastAdded, undoAdd, settle]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
