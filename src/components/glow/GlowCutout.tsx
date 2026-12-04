import { ScaledCutout, type CutoutSpec } from "../ui/ScaledCutout";
import { SIZES, SIZE_ORDER, type SizeId } from "./data";

/** Pixel size of each cut-out file (width ÷ height). */
const ASPECT: Record<SizeId, number> = { "1p": 526 / 973, "2p": 636 / 966 };

const spec = (id: SizeId): CutoutSpec => ({
  src: SIZES[id].cutout,
  alt: `Glow+ sauna, ${SIZES[id].name}`,
  aspect: ASPECT[id],
  height: SIZES[id].external.height,
  width: SIZES[id].external.width,
});

const SET = SIZE_ORDER.map(spec);

/** A Glow+ cut-out drawn to scale against the other size (both are 190 cm tall). Fills its positioned parent. */
export function GlowCutout({ id, sizes }: { id: SizeId; sizes: string }) {
  return <ScaledCutout spec={spec(id)} set={SET} sizes={sizes} />;
}
