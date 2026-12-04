import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { PaymentMarks } from "../ui/PaymentMarks";
import { ACCESSORIES_COLLECTION, NISEKO_COLLECTION, SAUNA_COLLECTIONS } from "./routes";

/** Footer links that go somewhere yet; the rest are placeholders. */
const HREFS: Record<string, string> = {
  "Traditional Saunas": SAUNA_COLLECTIONS.traditional.href,
  "Infrared Saunas": SAUNA_COLLECTIONS.infrared.href,
  "DualCore Saunas": SAUNA_COLLECTIONS.dualcore.href,
  "Ice Baths": NISEKO_COLLECTION,
  Accessories: ACCESSORIES_COLLECTION,
  "Founder’s Story": "/about#founder",
  "About Us": "/about",
  FAQs: "/faqs",
  "Contact Us": "/contact",
  "Shipping and Returns": "/support#shipping-and-returns",
  "Buy Now Pay Later": "/buy-now-pay-later",
  "Privacy Policy": "/support#privacy-policy",
  "Terms of Use": "/support#terms-of-use",
  "Warranty Information": "/support#warranty-information",
  "Security Policy": "/support#security",
};

const COLUMNS = [
  { title: "SHOP", links: ["Traditional Saunas", "Infrared Saunas", "DualCore Saunas", "Ice Baths", "Accessories"] },
  { title: "LEARN", links: ["Founder’s Story", "About Us", "FAQs"] },
  {
    title: "SUPPORT",
    links: ["Contact Us", "Warranty Information", "Shipping and Returns", "Buy Now Pay Later", "Privacy Policy", "Terms of Use", "Security Policy"],
  },
];

/** Social links (placeholder URLs). Simple line icons in the cream of the footer text. */
const SOCIALS = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.25" cy="6.75" r="0.9" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: <path d="M13.5 20.5v-7h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5v7" />,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M8 10.5v6" />
        <circle cx="8" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
        <path d="M11.5 16.5v-6M11.5 13.25c0-1.65 1-2.75 2.5-2.75s2.5 1.05 2.5 2.75v3.25" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="2.75" y="5.5" width="18.5" height="13" rx="4" />
        <path d="M10.25 9.5v5l4.25-2.5z" fill="currentColor" />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer data-header-theme="dark" className="bg-odin-grey pb-10 pt-24 max-lg:pb-8 max-lg:pt-14">
      <Container className="flex flex-col gap-16 max-lg:gap-10">
        <div className="grid grid-cols-[minmax(240px,0.95fr)_minmax(0,2fr)] items-start gap-20 max-xl:gap-12 max-lg:grid-cols-1 max-lg:gap-10">
          <div className="flex w-full max-w-[360px] flex-col items-start gap-[26px] max-lg:max-w-[420px]">
            <Link href="/" aria-label="ODIN Home" className="transition-opacity hover:opacity-80">
              <Image
                src="/figma/footer/odin-lockup-white.png"
                alt="ODIN"
                width={111}
                height={134}
                className="h-[134px] w-[111px] object-contain"
              />
            </Link>
            <p className="text-body text-muted-on-dark">
              Saunas, ice baths and recovery gear. Built for performance.
            </p>
            <form className="flex w-full items-center gap-2" action="#">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Email address"
                className="text-body h-[30px] min-w-0 flex-1 rounded-[4px] bg-olive-grey px-3 py-0 text-odin-cream placeholder:text-muted-on-dark focus:outline-1 focus:outline-muted-on-dark"
              />
              <Button type="submit" variant="inverse" className="h-[30px] shrink-0 py-0">
                Sign up
              </Button>
            </form>
            <p className="text-body whitespace-pre-wrap text-muted-on-dark">
              {"Talk to a Team  "}
              <a href="tel:1300423428">1300 423 428</a>, Mon–Sat
            </p>
            <p className="text-body -mt-4 text-muted-on-dark">
              Showroom:{" "}
              <a href="https://maps.google.com/?q=117+York+Street,+South+Melbourne+VIC+3205" target="_blank" rel="noopener noreferrer" className="hover:text-odin-cream">
                117 York Street, South Melbourne
              </a>
            </p>
            <ul className="flex items-center gap-2" aria-label="Follow ODIN">
              {SOCIALS.map((so) => (
                <li key={so.label}>
                  <a
                    href={so.href}
                    aria-label={so.label}
                    className="flex size-10 items-center justify-center rounded-full border border-olive-grey-line text-odin-cream transition-colors hover:bg-olive-grey"
                  >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      {so.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Give support more room; on phones it spans the two navigation columns. */}
          <div className="grid grid-cols-[1fr_0.8fr_1.2fr] gap-x-8 gap-y-10 max-sm:grid-cols-2 max-sm:gap-x-6">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className={`flex min-w-0 flex-col gap-5 ${col.title === "SUPPORT" ? "max-sm:col-span-2" : ""}`}>
              {/* Headings set heavier and brighter than the links beneath them. */}
              <p className="text-label-sm whitespace-nowrap text-white">{col.title}</p>
              <ul className={`grid gap-x-6 gap-y-[14px] ${col.title === "SUPPORT" ? "max-sm:grid-cols-2" : ""}`}>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href={HREFS[l] ?? "#"} className="text-body text-odin-cream hover:opacity-70">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-5 border-t border-olive-grey-line pt-7 max-lg:flex-col max-lg:items-start">
          <p className="text-body flex flex-wrap gap-x-4 gap-y-1 text-muted-on-dark">
            <span className="whitespace-nowrap">© 2026 ODIN. All rights reserved.</span>
            <span className="whitespace-nowrap">ABN 26 700 111 146</span>
          </p>
          <div className="ml-auto max-lg:ml-0"><PaymentMarks tone="muted-on-dark" /></div>
        </div>
      </Container>
    </footer>
  );
}
