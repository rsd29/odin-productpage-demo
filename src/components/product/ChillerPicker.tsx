"use client";

import { CHILLERS, SIZES, priceLabel, pricingFor } from "./data";
import { PickCard, PickCards } from "./PickCard";
import { useProduct } from "./ProductContext";

// "Choose Your Chiller": with the 1HP chiller (selected to start) or the tub only. Each card shows the
// size's price with that choice.

export function ChillerPicker() {
  const { size, chiller, setChiller } = useProduct();
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-h5 text-odin-grey">Choose Your Chiller</h2>
      <PickCards label="Chiller">
        {CHILLERS.map((c) => (
          <PickCard
            key={c.id}
            name={c.name}
            image={c.image}
            specs={c.specs}
            price={priceLabel(pricingFor(SIZES[size], c.id))}
            on={chiller === c.id}
            onClick={() => setChiller(c.id)}
          />
        ))}
      </PickCards>
    </div>
  );
}
