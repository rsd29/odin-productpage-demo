"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { BuyBarProvider } from "../product/BuyBarContext";
import type { Finish } from "../product/data";
import { finishFromUrl, heaterFromUrl, writeFinishToUrl, writeHeaterToUrl } from "../product/routes";
import { SIZES, WARRANTY_ADDON, pricingFor, redLightById, type HeaterId, type RedLightId, type SizeId } from "./data";

/** PureLight configuration. Each size has its own page, so the size is fixed by the page. */
type PureLightState = {
  size: SizeId;
  finish: Finish;
  setFinish: (f: Finish) => void;
  heater: HeaterId;
  setHeater: (h: HeaterId) => void;
  /** The 5-year extended warranty add-on. */
  warranty: boolean;
  setWarranty: (v: boolean) => void;
  /** The EverGlow red light panel add-on, if one is chosen. */
  redLight: RedLightId | null;
  setRedLight: (v: RedLightId | null) => void;
  /** Sale price for the size and heater plus add-ons (undefined while the setup has no price). */
  total?: number;
  /** The "Which one fits you best?" size comparison. */
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
};

const PureLightContext = createContext<PureLightState | null>(null);

/** The query only changes through setFinish, which tracks its own state, so there's nothing to subscribe to. */
const noSubscribe = () => () => {};

export function PureLightProvider({ size, children }: { size: SizeId; children: ReactNode }) {
  // Opens on the colour chosen on the collection page (?finish=black), read on the client after hydration.
  const urlFinish = useSyncExternalStore(noSubscribe, finishFromUrl, () => null);
  const [chosen, setChosen] = useState<Finish | null>(null);
  const finish = chosen ?? urlFinish ?? "Red Cedar";
  const setFinish = (f: Finish) => {
    setChosen(f);
    writeFinishToUrl(f);
  };
  // Opens on the heater of the collection it came from (?heater=dualcore or traditional).
  const urlHeater = useSyncExternalStore(noSubscribe, heaterFromUrl, () => null);
  const [chosenHeater, setChosenHeater] = useState<HeaterId | null>(null);
  const heater = chosenHeater ?? urlHeater ?? "infrared";
  const setHeater = (h: HeaterId) => {
    setChosenHeater(h);
    writeHeaterToUrl(h);
  };
  const [warranty, setWarranty] = useState(false);
  const [redLight, setRedLight] = useState<RedLightId | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const price = pricingFor(SIZES[size], heater).price;
  const total = price === undefined ? undefined : price + (warranty ? WARRANTY_ADDON.price : 0) + (redLightById(redLight)?.price ?? 0);
  return (
    <PureLightContext.Provider
      value={{ size, finish, setFinish, heater, setHeater, warranty, setWarranty, redLight, setRedLight, total, compareOpen, setCompareOpen }}
    >
      <BuyBarProvider>{children}</BuyBarProvider>
    </PureLightContext.Provider>
  );
}

export function usePureLight() {
  const ctx = useContext(PureLightContext);
  if (!ctx) throw new Error("usePureLight must be used inside <PureLightProvider>");
  return ctx;
}
