import type { Finish } from "../product/data";
import { ScaledCutout, type CutoutSpec } from "../ui/ScaledCutout";
import { SIZES, SIZE_ORDER, cutoutFor, type SizeId } from "./data";

/** Pixel size of each cut-out file (width ÷ height), per finish. */
const ASPECT: Record<Finish, Record<SizeId, number>> = {
  "Red Cedar": { "2p": 424 / 603, "3p": 402 / 603 },
  Black: { "2p": 778 / 900, "3p": 863 / 900 },
};

const spec = (id: SizeId, finish: Finish): CutoutSpec => ({
  src: cutoutFor(SIZES[id], finish),
  alt: `PureLight sauna, ${SIZES[id].name}, ${finish}`,
  aspect: ASPECT[finish][id],
  height: SIZES[id].external.height,
  width: SIZES[id].external.width,
});

/**
 * A PureLight cut-out in the chosen finish, drawn to scale against the other size (both are about 195 cm
 * tall). Fills its positioned parent.
 */
export function PureLightCutout({ id, finish, sizes }: { id: SizeId; finish: Finish; sizes: string }) {
  return <ScaledCutout spec={spec(id, finish)} set={SIZE_ORDER.map((s) => spec(s, finish))} sizes={sizes} />;
}
