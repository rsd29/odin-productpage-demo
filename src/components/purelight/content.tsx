// Copy: masseusehealth.co/products/purelight-indoor-infrared-sauna ("Set a higher standard" features,
// reviews and "Sauna questions? Start here." FAQs), tightened for ODIN. "Why buy" mirrors the Niseko's.

import type { FaqItem } from "../product/Faq";
import { B, Prose } from "../product/FaqProse";
import type { Testimonial } from "../product/Reviews";
import type { ScienceTile } from "../product/TheScience";

const IMG = "/products/purelight";

/** Square photos in the tall tiles: each crop is centred on the person or detail that matters. */
export const WHY_TILES: ScienceTile[] = [
  {
    tag: "Spa-level craftsmanship",
    title: "Premium certified Canadian red cedar, inside and out",
    body: [
      ["Natural red cedar brings ", { b: "warmth, character and a refined finish" }, " to every session."],
      [{ b: "A richer sauna experience" }, " from the moment you step inside."],
    ],
    img: `${IMG}/12.webp`,
    ratio: 1,
    frame: { x: 0.45, y: 0.5 },
  },
  {
    tag: "Sweat deeper",
    title: "Mica and full-spectrum infrared heat",
    body: [
      [{ b: "Deep, even heat" }, " that loosens tight muscles and helps you recover after hard training."],
      ["A recommended range of ", { b: "37°C to 55°C" }, " for a steady, rewarding sweat."],
    ],
    img: `${IMG}/3.webp`,
    ratio: 1,
    frame: { x: 0.5, y: 0.5 },
  },
  {
    tag: "Settle in",
    title: "Made for staying with the ritual",
    body: [
      [{ b: "Chromotherapy, padded backrests, ventilation" }, " and Bluetooth audio."],
      ["Choose your soundtrack, set the lighting and ", { b: "settle in." }],
    ],
    img: `${IMG}/11.webp`,
    ratio: 1,
    frame: { x: 0.42, y: 0.5 },
  },
  {
    tag: "Make it yours",
    title: "K5 control across three heater groups",
    body: [
      [{ b: "Three heater groups" }, ", each with 0–100% power control."],
      ["Temperature, timer, lighting and audio from the ", { b: "touchscreen or your phone." }],
    ],
    img: `${IMG}/4.webp`,
    ratio: 1.5,
    frame: { x: 0.6, y: 0.5 },
  },
];

/** MHC customer reviews shown on the PureLight page, trimmed to one line each. */
export const REVIEWS: Testimonial[][] = [
  [
    { quote: "I use it three to four times a week and the quality really shows.", name: "Anthony K.", role: "Customer review" },
    { quote: "By far one of the best saunas I have ever been in.", name: "Oliver", role: "Customer review" },
    { quote: "Fantastic product that has become a staple in my recovery routine.", name: "Tom Stewart", role: "Customer review" },
    { quote: "One of the best saunas. Heats up quickly and plenty of space!", name: "Jack", role: "Customer review" },
    { quote: "Used my sauna for the first time today. Absolutely love it.", name: "Leanne P.", role: "Customer review" },
  ],
];

export const FAQS: FaqItem[] = [
  {
    q: "What's the difference between an infrared sauna and a traditional sauna?",
    a: (
      <Prose>
        <p>
          Traditional saunas heat the air around you, while infrared saunas use infrared heaters to{" "}
          <B>warm your body more directly.</B>
        </p>
        <p>
          Infrared saunas run at lower temperatures, so it&rsquo;s easier to settle in and enjoy{" "}
          <B>a satisfying sweat without the intense heat</B> of a traditional sauna.
        </p>
      </Prose>
    ),
  },
  {
    q: "How hot does PureLight get?",
    a: (
      <Prose>
        <p>
          PureLight can reach <B>up to 70°C</B>, but you can keep things gentle or build up to a deeper sweat within the
          recommended range of <B>37°C to 55°C</B>.
        </p>
        <p>Allow 10–15 minutes for the sauna to warm up before you settle in.</p>
      </Prose>
    ),
  },
  {
    q: "What's included in my purchase?",
    a: (
      <Prose>
        <p>
          Your PureLight comes with <B>all the components and fittings needed for assembly</B>, plus an AUX cable and a
          4&nbsp;mm hex key.
        </p>
        <p>
          Touchscreen controls, chromotherapy, built-in ventilation, Bluetooth audio and Smart Life app connectivity are
          ready once it&rsquo;s set up. <B>At least two adults are needed for assembly.</B>
        </p>
      </Prose>
    ),
  },
  {
    q: "Do I need an electrician to install PureLight?",
    a: (
      <Prose>
        <p>
          Not usually. The 2P model needs <B>220&nbsp;V, 10&nbsp;A and 2230&nbsp;W</B>; the 3P model needs{" "}
          <B>220&nbsp;V, 15&nbsp;A and 2560&nbsp;W</B>.
        </p>
        <p>
          If you already have a suitable power outlet, there&rsquo;s no need for new wiring. Otherwise, speak to a
          licensed electrician first. For a smooth setup, use an accessible outlet dedicated to the sauna while it&rsquo;s
          in use.
        </p>
      </Prose>
    ),
  },
  {
    q: "Can PureLight be used outdoors?",
    a: (
      <Prose>
        <p>
          <B>Yes. PureLight is built as an outdoor sauna</B>, with a projecting roof to shed rain. Set it on a stable,
          level and completely flat surface, such as a concrete slab or a solid deck.
        </p>
        <p>
          Talk to us about your site and power supply before you order, and we&rsquo;ll help you plan the install.
        </p>
      </Prose>
    ),
  },
  {
    q: "Can I control PureLight from my phone?",
    a: (
      <Prose>
        <p>
          <B>Yes.</B> PureLight connects to the <B>Smart Life app</B> over 2.4&nbsp;GHz Wi-Fi, so you can control the
          heaters and lighting and schedule sessions from your phone.
        </p>
      </Prose>
    ),
  },
  {
    q: "How long should a session be?",
    a: (
      <Prose>
        <p>
          Around <B>30–45 minutes</B> is recommended for general use. Adjust the time and temperature to suit how
          you&rsquo;re feeling, and <B>step out straight away if you feel unwell or overheated.</B>
        </p>
      </Prose>
    ),
  },
  {
    q: "Are there any safety considerations when using PureLight?",
    a: (
      <Prose>
        <p>
          Infrared saunas are generally well tolerated, but should still be used responsibly.{" "}
          <B>Always read the safety info in your user manual first.</B>
        </p>
        <p>
          If you&rsquo;re new to infrared heat, <B>start with shorter, lower-temperature sessions</B> and build up
          gradually. If you have any medical conditions, <B>check with a qualified professional</B> first. Children can use
          PureLight only when closely supervised by an adult.
        </p>
      </Prose>
    ),
  },
  {
    q: "How do I clean and care for my PureLight?",
    a: (
      <Prose>
        <p>
          <B>Use towels on the bench and floor</B> during your session, then let the sauna cool before wiping the
          interior with a soft, slightly damp cloth. Let the timber dry completely before your next session.
        </p>
        <p>Keep steam cleaners, harsh chemicals and direct sprays of water away from the cabin.</p>
      </Prose>
    ),
  },
  {
    q: "Why should I buy an ODIN sauna over other brands?",
    a: (
      <Prose>
        <p>
          ODIN was started by Michael Clark, who built his own recovery routine around hot and cold. Every ODIN is built
          to the standard he wanted for himself: <B>premium materials, made to last, and easy to use every day.</B>
        </p>
        <p>
          You deal with real people who know the products, from choosing your size through to delivery day and beyond,
          with <B>Lifetime Concierge Service</B> and a <B>comprehensive two-year warranty</B> for your peace of mind.
        </p>
        <p>
          And with flexible payment options, including <B>Afterpay and humm</B>, elite performance and recovery is within
          reach.
        </p>
      </Prose>
    ),
  },
  {
    q: "Do you deliver Australia-wide, and how long does it take?",
    a: (
      <Prose>
        <p>
          <B>Yes! We deliver Australia-wide</B> using trusted couriers. If your PureLight is in stock,{" "}
          <B>we&rsquo;ll process and ship it the next business day</B>, and most customers receive it within a few days.
        </p>
        <p>
          After you order, our team will contact you to <B>arrange a convenient delivery date and time</B>. Delivery
          times may vary depending on your location.
        </p>
      </Prose>
    ),
  },
];
