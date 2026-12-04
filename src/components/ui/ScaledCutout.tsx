import Image from "next/image";

/** One size's cut-out: the photo's pixel shape and the product's real height. */
export type CutoutSpec = {
  src: string;
  alt: string;
  /** width ÷ height of the cut-out file */
  aspect: number;
  /** cm */
  height: number;
  /** cm, external */
  width: number;
};

/**
 * How much a narrower size shrinks beyond its real height: (width ÷ widest)^NARROWER. 0 draws every size at its
 * true height; a little above that lets the smaller size read as smaller (1P vs 2P ≈ 92%).
 */
const NARROWER = 0.3;

/** Drawn height of a size, as a fraction of the set's largest. */
const scaleOf = (s: CutoutSpec, tallest: number, widest: number) => (s.height / tallest) * (s.width / widest) ** NARROWER;

/**
 * A cut-out drawn to the same scale as the other sizes in `set`, standing on a shared baseline. The photos are
 * three-quarter views (their width mixes the product's width and depth), so height is the measure they share:
 * each cut-out's height follows the product's real height, its width follows its own photo, and the whole set
 * is fitted so the widest one just fits. Fills its positioned parent.
 */
export function ScaledCutout({ spec, set, sizes }: { spec: CutoutSpec; set: CutoutSpec[]; sizes: string }) {
  const tallest = Math.max(...set.map((s) => s.height));
  const widest = Math.max(...set.map((s) => s.width));
  const scale = (s: CutoutSpec) => scaleOf(s, tallest, widest);
  const top = Math.max(...set.map(scale));
  // The set's shared frame: as tall as the largest drawn size, as wide as the widest photo at that scale.
  const frame = Math.max(...set.map((s) => (s.aspect * scale(s)) / top));
  return (
    <span className="absolute inset-x-[10%] bottom-[7%] top-[9%] [container-type:size]">
      <span
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{ width: `min(100cqw, 100cqh * ${frame})`, height: `min(100cqh, 100cqw / ${frame})` }}
      >
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{ height: `${(scale(spec) / top) * 100}%`, aspectRatio: spec.aspect }}
        >
          <Image src={spec.src} alt={spec.alt} fill sizes={sizes} className="object-contain object-bottom" />
        </span>
      </span>
    </span>
  );
}
