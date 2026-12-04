"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { TOPIC_CHANGE, TopicBrowser } from "../editorial/TopicBrowser";
import { BODY, SMALL } from "../editorial/type";
import { INTRO, PHONE, TITLE, TOPICS } from "./content";
import { PhotoBanner } from "../ui/PhotoBanner";

/** Topics that have become their own pages: old links to them go there. */
const MOVED: Record<string, string> = { "#contact-us": "/contact", "#buy-now-pay-later": "/buy-now-pay-later" };

/** One fixed banner photo shared by every support topic. */
const BANNER = { src: "/images/sauna-interior.webp", position: "75% 2%" };

/** The topic in the address: its own link, or the one holding the linked question. */
const topicFromUrl = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return (TOPICS.find((t) => t.id === id || t.questions.some((q) => q.id === id)) ?? TOPICS[0]).id;
};

const subscribe = (listener: () => void) => {
  const events = ["hashchange", "popstate", TOPIC_CHANGE];
  events.forEach((e) => window.addEventListener(e, listener));
  return () => events.forEach((e) => window.removeEventListener(e, listener));
};

const LINK = "text-odin-cream underline decoration-1 underline-offset-4 hover:opacity-70";

function Help() {
  return (
    <div className={`${BODY} flex flex-col items-start gap-2`}>
      <p className={SMALL}>A little more help?</p>
      <p>Our Australian team is here for you.</p>
      <p>
        <a href={`tel:${PHONE.replace(/ /g, "")}`} className={`${LINK} whitespace-nowrap`}>
          {PHONE}
        </a>
        , Monday–Saturday
      </p>
      <Link href="/faqs" className={LINK}>
        Explore our FAQs
      </Link>
    </div>
  );
}

/** The Support page: the FAQs' layout, showing one topic at a time beneath the collections' photo banner. */
export function SupportView() {
  const topic = useSyncExternalStore(subscribe, topicFromUrl, () => TOPICS[0].id);
  const router = useRouter();
  useEffect(() => {
    const page = MOVED[window.location.hash];
    if (page) router.replace(page);
  }, [router]);
  return (
    <>
      <PhotoBanner title={TITLE} tagline={INTRO} image={BANNER} />
      <TopicBrowser categories={TOPICS} selected={topic} name="Support" noun="result" phone={PHONE} help={<Help />} collapsible={false} />
    </>
  );
}
