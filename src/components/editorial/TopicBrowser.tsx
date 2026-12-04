"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Container } from "../ui/Container";
import { SHOWROOM, answerText, type Block, type Category, type Item, type Question } from "./topics";
import { BODY, KEEP_MUTED, NOTE, SMALL, TITLE } from "./type";

const MAP_HREF = "https://maps.google.com/?q=117+York+Street,+South+Melbourne+VIC+3205";

/** Sent on the window when a topic is chosen in the column (changing the address doesn't announce itself). */
export const TOPIC_CHANGE = "topicchange";

// ---------------------------------------------------------------------------------------------------
// Text: search marks and links

/** Lower case with curly quotes straightened. Same length as the original, so match positions carry over. */
const plain = (s: string) => s.toLowerCase().replace(/[‘’]/g, "'");

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A written link, e.g. [our FAQs](/faqs). */
const LINK = /^\[(.+?)\]\((.+?)\)$/;
const PHONE = /^1300 \d{3} \d{3}$/;
/** Splits text around its written links, phone numbers and the showroom address, keeping each. */
const TOKENS = new RegExp(`(\\[.+?\\]\\(.+?\\)|1300 \\d{3} \\d{3}|${escape(SHOWROOM)})`);

/** Text with the searched words marked, and written links, phone numbers and the showroom address as links. */
function Text({ children, words }: { children: string; words: string[] }) {
  const marked = (s: string): ReactNode => {
    if (!words.length) return s;
    const out: ReactNode[] = [];
    let at = 0;
    for (const h of plain(s).matchAll(new RegExp(words.map(escape).join("|"), "g"))) {
      const end = h.index + h[0].length;
      out.push(
        s.slice(at, h.index),
        <mark key={h.index} className="rounded-[2px] bg-odin-blue/30 text-inherit">
          {s.slice(h.index, end)}
        </mark>,
      );
      at = end;
    }
    return [...out, s.slice(at)];
  };
  const link = "text-odin-cream underline decoration-1 underline-offset-4 hover:opacity-70";
  return children.split(TOKENS).map((part, i) => {
    const written = LINK.exec(part);
    if (written) {
      const [, label, href] = written;
      // Links to a section are plain anchors: the smooth scroll picks up this page's, and another page opens
      // fresh, so it lands on its section.
      return href.includes("#") ? (
        <a key={i} href={href} className={link}>
          {marked(label)}
        </a>
      ) : (
        <Link key={i} href={href} className={link}>
          {marked(label)}
        </Link>
      );
    }
    if (PHONE.test(part))
      return (
        <a key={i} href={`tel:${part.replace(/ /g, "")}`} className={`${link} whitespace-nowrap`}>
          {marked(part)}
        </a>
      );
    if (part === SHOWROOM)
      return (
        <a key={i} href={MAP_HREF} target="_blank" rel="noopener noreferrer" className={link}>
          {marked(part)}
        </a>
      );
    return <span key={i}>{marked(part)}</span>;
  });
}

// ---------------------------------------------------------------------------------------------------
// Questions and answers

function ListItem({ item, words }: { item: Item; words: string[] }) {
  if (typeof item === "string") return <Text words={words}>{item}</Text>;
  return (
    <>
      <span className="font-medium text-odin-cream">
        <Text words={words}>{item.label}</Text>
      </span>{" "}
      <Text words={words}>{item.text}</Text>
    </>
  );
}

/** A longer answer opens in cream (the reply itself), then its detail follows in the quieter body colour. */
export function Answer({ blocks, words = [] }: { blocks: Block[]; words?: string[] }) {
  return (
    <div className={`${BODY} flex flex-col gap-4`}>
      {blocks.map((b, i) => {
        if (typeof b === "string")
          return (
            <p key={i} className={i === 0 && blocks.length > 1 ? "text-odin-cream" : undefined}>
              <Text words={words}>{b}</Text>
            </p>
          );
        if ("heading" in b)
          return (
            <h4 key={i} className={`${NOTE} pt-2 text-odin-cream`}>
              <Text words={words}>{b.heading}</Text>
            </h4>
          );
        const List = b.ordered ? "ol" : "ul";
        return (
          <List key={i} className={`flex flex-col gap-2 pl-5 marker:text-odin-cream/60 ${b.ordered ? "list-decimal" : "list-disc"}`}>
            {b.list.map((item, j) => (
              <li key={j} className="pl-1">
                <ListItem item={item} words={words} />
              </li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

function Row({ item, open, words, onToggle, collapsible }: { item: Question; open: boolean; words: string[]; onToggle: () => void; collapsible: boolean }) {
  if (!collapsible) {
    return (
      <li id={item.id} className="scroll-mt-[40px] border-t border-olive-grey-line py-7 max-lg:scroll-mt-[64px] max-lg:py-6">
        <h3 id={`${item.id}-q`} className={`${SMALL} mb-4`}>
          <Text words={words}>{item.q}</Text>
        </h3>
        <div id={`${item.id}-a`}>
          <Answer blocks={item.a} words={words} />
        </div>
      </li>
    );
  }

  return (
    // The scroll margin clears the phone category bar (smooth scrolling adds the site header's height itself).
    <li id={item.id} className="scroll-mt-[40px] border-t border-olive-grey-line max-lg:scroll-mt-[64px]">
      <h3>
        <button
          type="button"
          id={`${item.id}-q`}
          aria-expanded={open}
          aria-controls={`${item.id}-a`}
          onClick={onToggle}
          className="group flex w-full cursor-pointer items-center gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-odin-cream max-lg:gap-4 max-lg:py-5"
        >
          <span className={`${SMALL} min-w-0 flex-1 transition-opacity group-hover:opacity-70`}>
            <Text words={words}>{item.q}</Text>
          </span>
          {/* Plus → minus, as in the product pages' accordions. */}
          <svg
            aria-hidden
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="shrink-0 text-odin-cream"
          >
            <path d="M3 10H17" />
            <path
              d="M10 3V17"
              className={`origin-center transition-[transform,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                open ? "rotate-90 opacity-0" : ""
              }`}
            />
          </svg>
        </button>
      </h3>
      <div
        id={`${item.id}-a`}
        role="region"
        aria-labelledby={`${item.id}-q`}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pb-8 pr-11 max-lg:pb-6 max-lg:pr-0">
            <Answer blocks={item.a} words={words} />
          </div>
        </div>
      </div>
    </li>
  );
}

// ---------------------------------------------------------------------------------------------------

/**
 * The FAQs' and Support page's layout: a search, then the categories in a left column that stays put and follows
 * the scroll, beside the questions. Below 1024px the categories are a bar under the header that scrolls sideways.
 * Any number of questions can be open at once. Each has its own link (/faqs#id), which opens it.
 *
 * With `selected` (Support), only that category shows, and the column switches between them. A search still
 * covers every category. With `collapsible={false}`, text stays visible and the content area is at least
 * one viewport tall (with a 640px floor), giving every Support topic the same minimum page height.
 */
export function TopicBrowser({
  categories,
  selected,
  name,
  noun,
  phone,
  help,
  collapsible = true,
}: {
  categories: Category[];
  /** The one category to show. The page works it out from the address. Leave out to show them all. */
  selected?: string;
  /** Names the search and the category list, e.g. "the FAQs". */
  name: string;
  /** What the search counts, e.g. "answer". */
  noun: string;
  /** Offered when a search finds nothing. */
  phone: string;
  /** Sits under the category column (after the questions on phones). */
  help?: ReactNode;
  /** Render ordinary headings and visible prose instead of accordion controls. */
  collapsible?: boolean;
}) {
  const lenis = useLenis();
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set());
  /** Rows opened or closed by hand during a search; the rest follow the search (see isOpen). */
  const [searchToggles, setSearchToggles] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState(categories[0].id);
  const bar = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const fieldId = useId();

  /** Every question's searchable text. */
  const index = useMemo(
    () =>
      new Map(
        categories.flatMap((c) =>
          c.questions.map((q) => [q.id, { question: plain(q.q), all: plain(`${q.q} ${answerText(q.a)}`) }] as const),
        ),
      ),
    [categories],
  );

  const deferred = useDeferredValue(query);
  const words = useMemo(() => {
    const all = plain(deferred).split(/\s+/).filter(Boolean);
    // A single letter would match every question: wait for a second one.
    return all.length === 1 && all[0].length < 2 ? [] : all;
  }, [deferred]);
  const searching = words.length > 0;

  const shown = useMemo(
    () =>
      categories
        .filter((c) => searching || !selected || c.id === selected)
        .map((c) => ({
          ...c,
          questions: searching ? c.questions.filter((q) => words.every((w) => index.get(q.id)!.all.includes(w))) : c.questions,
        }))
        .filter((c) => c.questions.length),
    [categories, selected, index, searching, words],
  );
  const count = shown.reduce((n, c) => n + c.questions.length, 0);

  // While searching, a match that's only in the answer opens, so it's clear why it's listed.
  const isOpen = (q: Question) =>
    searching ? (searchToggles[q.id] ?? !words.every((w) => index.get(q.id)!.question.includes(w))) : openIds.has(q.id);

  const toggle = (q: Question) => {
    const next = !isOpen(q);
    if (searching) {
      setSearchToggles((t) => ({ ...t, [q.id]: next }));
      return;
    }
    setOpenIds((prev) => {
      const ids = new Set(prev);
      if (next) ids.add(q.id);
      else ids.delete(q.id);
      return ids;
    });
    // The address follows the question just opened, so it can be copied and shared.
    const { pathname, search: params, hash } = window.location;
    if (next) window.history.replaceState(window.history.state, "", `#${q.id}`);
    else if (hash === `#${q.id}`) window.history.replaceState(window.history.state, "", selected ? `#${selected}` : pathname + params);
  };

  const search = (value: string) => {
    setQuery(value);
    setSearchToggles({});
  };

  /** Switches to a category (with `selected`), bringing its top back into view if it has scrolled away. */
  const choose = (id: string) => {
    search("");
    if (id !== selected) {
      window.history.pushState(window.history.state, "", `#${id}`);
      window.dispatchEvent(new Event(TOPIC_CHANGE));
    }
    const el = content.current;
    if (el && lenis && (el.getBoundingClientRect().top < 45 || el.getBoundingClientRect().top > window.innerHeight)) lenis.scrollTo(el, { offset: -45 });
  };

  // A link to a question (/faqs#delivery-times) opens it and scrolls to it, on arrival or from within the page.
  // A link to a category scrolls to it or, with `selected`, to the top of the page it has switched.
  useEffect(() => {
    if (!lenis) return;
    const follow = (e?: Event) => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const question = index.has(id);
      if (!question && !categories.some((c) => c.id === id)) return;
      if (selected && !question) {
        setQuery("");
        if (e) lenis.scrollTo(0);
        return;
      }
      // A search may be hiding the target: show everything again, and give it a moment to appear.
      const find = () => content.current?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      const hidden = !find();
      if (question || hidden) setQuery("");
      if (question) setOpenIds((prev) => new Set(prev).add(id));
      window.setTimeout(
        () => {
          const el = find();
          if (el) lenis.scrollTo(el, { offset: -45 });
        },
        hidden ? 150 : 20,
      );
    };
    // After the first paint, once the page has its height.
    const t = window.setTimeout(() => follow(), 50);
    window.addEventListener("hashchange", follow);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", follow);
    };
    // `selected` only says which kind of page this is, which doesn't change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis, index, categories]);

  // The current category follows the scroll: the last one to reach the point where its link lands it (or the
  // last of all at the foot of the page, where a short one can't scroll that far up).
  useEffect(() => {
    const update = () => {
      // Only this page's own: Next can keep the previous page in the document, hidden.
      const sections = [...(content.current?.querySelectorAll<HTMLElement>("[data-topic]") ?? [])];
      if (!sections.length) return;
      const line = 45 + parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 24;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter((s) => s.getBoundingClientRect().top <= line);
      setActive(((atEnd ? sections : passed).at(-1) ?? sections[0]).dataset.topic!);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [shown]);

  // On phones the bar scrolls sideways: keep the current category in view.
  useEffect(() => {
    const strip = bar.current;
    const link = strip?.querySelector<HTMLElement>(`a[href="#${selected ?? active}"]`);
    if (!strip || !link) return;
    strip.scrollTo({ left: link.offsetLeft - (strip.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active, selected]);

  return (
    <div className="pb-16 pt-16 max-lg:pb-10 max-lg:pt-10">
      <Container>
        <form role="search" onSubmit={(e) => e.preventDefault()} className={`${KEEP_MUTED} relative`}>
          <label htmlFor={`${fieldId}-search`} className="sr-only">
            Search {name}
          </label>
          <svg
            aria-hidden
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-muted-on-dark"
          >
            <circle cx="9.5" cy="9.5" r="6.5" />
            <path d="m14.5 14.5 4.5 4.5" />
          </svg>
          <input
            ref={input}
            id={`${fieldId}-search`}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && search("")}
            placeholder={`Search ${name}`}
            className="w-full border-b border-olive-grey-line bg-transparent py-5 pl-10 pr-20 font-display text-[clamp(18px,1.6vw,22px)] font-medium text-odin-cream outline-none transition-colors placeholder:text-muted-on-dark focus:border-odin-cream max-lg:py-4 max-lg:pl-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                search("");
                input.current?.focus();
              }}
              className={`${NOTE} absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer py-2 text-odin-cream hover:opacity-70`}
            >
              Clear
            </button>
          )}
        </form>
        <p role="status" className={`${BODY} ${searching ? "pt-4" : "sr-only"}`}>
          {searching ? `${count} ${noun}${count === 1 ? "" : "s"} for “${deferred.trim()}”` : ""}
        </p>
      </Container>

      <Container className="pt-12 max-lg:pt-4 lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-20">
        {/* Desktop: a column that sticks below the compact header (45px). Phones: a full-width bar under it, whose
            background reaches a little way up behind the header, so nothing shows through the join. */}
        <div className="sticky top-[85px] z-30 self-start max-lg:top-[45px] max-lg:-mx-5 max-lg:bg-ink max-lg:before:absolute max-lg:before:inset-x-0 max-lg:before:-top-3 max-lg:before:h-3 max-lg:before:bg-ink">
          <nav
            ref={bar}
            aria-label={`Topics in ${name}`}
            className={`${KEEP_MUTED} relative flex flex-col max-lg:flex-row max-lg:gap-6 max-lg:overflow-x-auto max-lg:border-b max-lg:border-olive-grey-line max-lg:px-5 max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden`}
          >
            {categories.map((c) => {
              const listed = !searching || shown.some((s) => s.id === c.id);
              const current = listed && (searching ? active : (selected ?? active)) === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={current ? "true" : undefined}
                  // Faded while nothing in the category matches the search.
                  aria-disabled={!listed || undefined}
                  tabIndex={listed ? undefined : -1}
                  onClick={(e) => {
                    if (!selected || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    // Handled here, so the smooth scroll's own anchor handling doesn't also run.
                    e.preventDefault();
                    e.stopPropagation();
                    choose(c.id);
                  }}
                  className={`border-l py-2.5 pl-5 font-display text-[18px] font-medium leading-[1.3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-odin-cream max-lg:shrink-0 max-lg:whitespace-nowrap max-lg:border-b max-lg:border-l-0 max-lg:py-4 max-lg:pl-0 max-lg:text-[15px] ${
                    current
                      ? "border-odin-cream text-odin-cream"
                      : "border-olive-grey-line text-muted-on-dark hover:text-odin-cream max-lg:border-transparent"
                  } ${listed ? "" : "pointer-events-none *:opacity-35"}`}
                >
                  <span>{c.title}</span>
                </a>
              );
            })}
          </nav>
          {help && <div className="mt-10 pl-[21px] max-lg:hidden">{help}</div>}
        </div>

        <div ref={content} className={`flex min-w-0 flex-col gap-16 scroll-mt-[40px] max-lg:gap-10 max-lg:scroll-mt-[54px] max-lg:pt-10 ${collapsible ? "" : "min-h-[max(640px,calc(var(--svh)*100))]"}`}>
          {shown.map((c) => (
            // With `selected` the address names the topic, so the section has no id for the browser to jump to.
            <section key={c.id} id={selected ? undefined : c.id} data-topic={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-[40px] max-lg:scroll-mt-[86px]">
              <div className="flex flex-col gap-3 pb-6 max-lg:pb-5">
                <h2 id={`${c.id}-title`} className={TITLE}>
                  {c.title}
                </h2>
                {c.intro && <p className={BODY}>{c.intro}</p>}
              </div>
              <ul className="border-b border-olive-grey-line">
                {c.questions.map((q) => (
                  <Row key={q.id} item={q} open={isOpen(q)} words={words} onToggle={() => toggle(q)} collapsible={collapsible} />
                ))}
              </ul>
            </section>
          ))}
          {searching && count === 0 && (
            <div className="flex flex-col gap-4">
              <p className={TITLE}>{`No ${noun[0].toUpperCase()}${noun.slice(1)}s Found.`}</p>
              <p className={BODY}>
                <Text words={[]}>{`Try a different word, or call us on ${phone} and we’ll help.`}</Text>
              </p>
            </div>
          )}
          {help && <div className="lg:hidden">{help}</div>}
        </div>
      </Container>
    </div>
  );
}
