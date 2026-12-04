import Image from "next/image";
import { Container } from "../ui/Container";
import { isPlaceholder, type Menu, type MenuItem, type MenuProduct } from "./nav";

const LINK =
  "rounded-sm transition-opacity duration-150 ease-out hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream motion-reduce:transition-none";

export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className={`shrink-0 ${className}`}>
    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The card's call to action: menu cards are collection links, so no prices. */
export function CardCta({ p }: { p: MenuProduct }) {
  return (
    <span className="text-label-md flex items-center gap-1.5 text-odin-grey">
      {p.cta ?? "Shop collection"}
      <Arrow />
    </span>
  );
}

/** Each menu card sits in its own soft container on the white menu. */
export const MENU_CARD = "rounded-[14px] bg-warm-off-white p-2";

/** A grey card in the shape of a menu card: image block, then bars for the name, tagline and link. */
export function SkeletonCard({ imageClass = "aspect-[4/3]", compact = false }: { imageClass?: string; compact?: boolean }) {
  return (
    <div aria-hidden className={`flex min-w-0 flex-col ${MENU_CARD} ${compact ? "gap-3" : "gap-4"}`}>
      <span className={`block rounded-[10px] bg-line/60 ${imageClass}`} />
      <span className="flex flex-col gap-2 px-2 pb-3">
        <span className="h-5 w-3/5 rounded-[4px] bg-line/70" />
        {!compact && <span className="h-3 w-4/5 rounded-[4px] bg-line/50" />}
        <span className="mt-2 h-4 w-2/5 rounded-[4px] bg-line/70" />
      </span>
    </div>
  );
}

/** A collection card: photo, name, one line, and the link. Deliberately still: no hover effects. */
function ProductCard({ p }: { p: MenuItem }) {
  if (isPlaceholder(p)) return <SkeletonCard />;
  return (
    <a
      href={p.href ?? "#"}
      className={`flex min-w-0 flex-col gap-4 ${MENU_CARD} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-grey`}
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[10px] bg-white">
        <Image
          src={p.img}
          alt=""
          fill
          sizes="320px"
          style={{ objectPosition: p.focus, scale: p.zoom }}
          className={p.fit === "contain" ? "object-contain p-3" : "object-cover"}
        />
      </span>
      <span className="flex flex-1 flex-col gap-1.5 px-2 pb-3">
        <span className="text-h4 text-odin-grey">{p.name}</span>
        {/* Room for three lines on every card, so every menu opens to the same height. */}
        <span className="line-clamp-3 min-h-[calc(3*1.45em)] font-sans text-[14px] font-light leading-[1.45] text-muted">{p.tagline}</span>
        <span className="mt-auto pt-3">
          <CardCta p={p} />
        </span>
      </span>
    </a>
  );
}

/**
 * Desktop mega-menu panel: up to three product cards, then a "shop all" panel that takes the remaining
 * columns (so a two-product menu, like Saunas, has no empty gap).
 */
export function MegaMenuPanel({ menu }: { menu: Menu }) {
  return (
    <Container className="grid grid-cols-4 gap-6 py-10">
      {menu.products.map((p) => (
        <ProductCard key={isPlaceholder(p) ? p.id : p.name} p={p} />
      ))}

      {/* "Shop all": dark, so it reads apart from the collection cards. */}
      <div
        className="flex flex-col justify-between gap-6 rounded-[14px] bg-odin-grey p-6"
        style={{ gridColumn: `${Math.min(menu.products.length, 3) + 1} / -1` }}
      >
        <div className="flex flex-col gap-3">
          <p className="text-eyebrow text-muted-on-dark">{menu.all.eyebrow}</p>
          <p className="text-h4 text-odin-cream">{menu.all.title}</p>
        </div>
        <div className="flex flex-col gap-3">
          {menu.all.links.map((l) => (
            <a key={l.label} href={l.href ?? "#"} className={`text-label-md flex items-center gap-2 text-odin-cream ${LINK}`}>
              {l.label}
              <Arrow />
            </a>
          ))}
        </div>
      </div>
    </Container>
  );
}
