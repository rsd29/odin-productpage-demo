import type { ReactNode } from "react";

// FAQ answer building blocks. Kept out of Faq.tsx (a client component) so server-rendered content files,
// like each product's FAQ list, can use them directly.

/** Prose answer: roomy line spacing and paragraph gaps at a readable measure. */
export const Prose = ({ children }: { children: ReactNode }) => (
  <div className="flex w-full flex-col gap-4 pr-9 font-sans text-[15px] font-light leading-[1.7] text-olive-grey max-lg:pr-0">{children}</div>
);

/** The key point of an answer, set heavier and darker so it can be skimmed. (Turns white in the open panel.) */
export const B = ({ children }: { children: ReactNode }) => <strong className="font-medium text-odin-grey">{children}</strong>;
