import Link from "next/link";

const VERSIONS = [
  { id: "launch", label: "Launch", href: "/about/new" },
  { id: "post-launch", label: "Post-launch", href: "/about" },
] as const;

export type AboutVersion = (typeof VERSIONS)[number]["id"];

/**
 * Dev overlay on the About Us pages only: switches between the launch version and the post-launch one, so both
 * can be reviewed. Top right on desktop, below the header so it never covers the search and bag; bottom right
 * on phones. Remove once a version is chosen.
 */
export function VersionSwitch({ current }: { current: AboutVersion }) {
  return (
    <nav
      aria-label="About page version (dev)"
      className="fixed right-4 top-[152px] z-[60] flex items-center gap-1 rounded-full border border-white/15 bg-[#141413]/90 p-1 pl-3 font-sans text-[12px] text-white shadow-[0_6px_24px_rgb(0_0_0/0.25)] backdrop-blur max-lg:right-3 max-lg:top-auto max-lg:bottom-3"
    >
      <span className="pr-1 font-medium uppercase tracking-[0.08em] text-white/50">Dev</span>
      {VERSIONS.map((v) => (
        <Link
          key={v.id}
          href={v.href}
          aria-current={v.id === current ? "page" : undefined}
          className={`rounded-full px-3 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            v.id === current ? "bg-white text-[#141413]" : "text-white/80 hover:bg-white/10 hover:text-white"
          }`}
        >
          {v.label}
        </Link>
      ))}
    </nav>
  );
}
