// Copy: the client's "Glow+ Infrared Indoor Sauna — Website Copy" (marketing headings and body, infrared sauna
// benefits and FAQs), set in the page's components. Wording is the client's; only split into paragraphs
// with key points in bold.

import type { FaqItem } from "../product/Faq";
import { B, Prose } from "../product/FaqProse";
import type { ScienceTile } from "../product/TheScience";
import type { FeatureIconName } from "../ui/FeatureIcon";

const IMG = "/products/glow";

/** "Bring the Sauna Home". Each tile: the heading, its lead sentence, then the rest of the copy. */
export const WHY_TILES: ScienceTile[] = [
  {
    tag: "Sweat deeper, not hotter",
    title: "Get the deep, satisfying sweat you came for without feeling overwhelmed by aggressive heat.",
    body: [
      [
        { b: "Full-spectrum infrared warmth" },
        " and adjustable temperatures from ",
        { b: "30°C to 70°C" },
        " let you dial in a session that feels right for your body.",
      ],
    ],
    img: `${IMG}/12.webp`,
    ratio: 2200 / 1800,
    frame: { x: 0.72, y: 0.5 },
  },
  {
    tag: "Make your session work harder",
    title: "Built-in red light therapy adds a powerful second layer to your infrared sauna ritual.",
    body: [
      [
        "Supporting ",
        { b: "muscle recovery, healthier-looking skin" },
        " and a more energised post-session feel. So you get more from every session, ",
        { b: "without adding another device, booking or step to your day." },
      ],
    ],
    img: `${IMG}/4.webp`,
    ratio: 2200 / 1800,
    frame: { x: 0.55, y: 0.5 },
  },
  {
    tag: "Put the benefits on repeat",
    title: "Glow+ makes it easier to turn sauna sessions into a routine.",
    body: [
      [
        { b: "Simple setup, intuitive controls" },
        " and an indoor design that brings the ritual closer to everyday life. Add ",
        { b: "hassle-free delivery and a 2-year warranty" },
        ", and your new wellness habit feels easier to maintain.",
      ],
    ],
    img: `${IMG}/3.webp`,
    ratio: 2200 / 1800,
    frame: { x: 0.62, y: 0.5 },
  },
  {
    tag: "Settle into every detail",
    title: "Every detail is there to make your session feel premium, calm and considered.",
    body: [
      [
        "From the ",
        { b: "Hemlock timber cabin" },
        " to the soft interior lighting, integrated speakers and simple digital controls. ",
        { b: "Set your heat, choose your timer and settle in." },
      ],
    ],
    img: `${IMG}/14.webp`,
    ratio: 2200 / 1800,
    frame: { x: 0.5, y: 0.5 },
  },
];

/**
 * `lead`: the benefit in a sentence; `research`: the evidence behind it (the client's copy, split in two so the
 * card's back reads claim first, then proof). `image`: the photo on the card's front; `focus`: its crop.
 */
export type SaunaBenefit = { icon: FeatureIconName; title: string; lead: string; research: string; image: string; focus?: string };

/** "Infrared Sauna Benefits", word for word. */
export const BENEFITS: SaunaBenefit[] = [
  {
    icon: "heart",
    title: "Support cardiovascular performance",
    image: "/products/glow/8.webp",
    focus: "40% 40%",
    lead: "Regular sauna use places the heart and circulatory system under controlled stress, helping improve cardiovascular efficiency over time.",
    research:
      "A 2018 clinical review published in Mayo Clinic Proceedings linked frequent sauna bathing with improved circulation and reduced cardiovascular risk across large population studies.",
  },
  {
    icon: "soreness",
    title: "Reduce muscle soreness and stiffness",
    image: "/products/glow/14.webp",
    focus: "50% 50%",
    lead: "Heat exposure helps muscles relax and recover after hard training.",
    research:
      "A 2023 controlled study on post-exercise sauna use found improvements in muscle soreness and neuromuscular recovery following intense resistance training.",
  },
  {
    icon: "sleep",
    title: "Improve sleep quality",
    image: "/products/glow/12.webp",
    focus: "60% 30%",
    lead: "Most sauna users report better sleep after regular heat exposure.",
    research:
      "In a 2019 global sauna survey of regular bathers, 83.5% said sauna use improved their sleep quality lasting up to one to two nights after sessions, supporting recovery and readiness for the next day.",
  },
  {
    icon: "mood",
    title: "Reduce stress and elevate mood",
    image: "/products/glow/4.webp",
    focus: "45% 35%",
    lead: "Participants reported lower stress and improved mental clarity following regular use.",
    research:
      "A 2023 controlled study observed relaxation-related brain activity changes following sauna sessions, alongside self-reported improvements in wellbeing.",
  },
  {
    icon: "immune",
    title: "Support immune resilience",
    image: "/products/glow/3.webp",
    focus: "60% 50%",
    lead: "Regular sauna use has been linked with positive changes in immune function, enhancing the body’s capacity to respond to physical stress and training loads.",
    research:
      "Clinical studies have found increases in key immune markers following consistent heat exposure.",
  },
  {
    icon: "recovery",
    title: "Stay loose and move freely",
    image: "/products/glow/15.webp",
    focus: "45% 50%",
    lead: "Improve joint comfort and range of motion so you can train and move with less restriction.",
    research:
      "Clinical research has shown that heat therapy can reduce pain and stiffness in musculoskeletal conditions.",
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "What's included in my purchase?",
    a: (
      <Prose>
        <p>
          Your Glow+ Indoor Infrared Sauna arrives <B>flat-packed and ready to assemble</B>, with everything you need for
          setup and use.
        </p>
        <p>
          This includes the sauna cabin and bench, glass door assembly, infrared heating system, touchscreen control panel,
          temperature sensor, built-in speaker, cabin lighting, ventilation components, assembly hardware and user manual.
        </p>
      </Prose>
    ),
  },
  {
    q: "How hot does the Glow+ Indoor Infrared Sauna get?",
    a: (
      <Prose>
        <p>
          The Glow+ has an adjustable temperature range from <B>30°C to 70°C</B>, so you can choose a lighter session or a
          deeper sweat depending on how your body feels that day.
        </p>
      </Prose>
    ),
  },
  {
    q: "How long should I use the Glow+ Indoor Infrared Sauna for?",
    a: (
      <Prose>
        <p>
          If you&rsquo;re new to infrared sauna sessions, try starting with <B>15–20 minutes at a moderate temperature</B>{" "}
          and build up gradually.
        </p>
        <p>
          For experienced sauna users, the recommended red light therapy session duration is <B>20–30 minutes</B>.
        </p>
      </Prose>
    ),
  },
  {
    q: "Can I use red light therapy during sauna sessions, and do I need eye protection?",
    a: (
      <Prose>
        <p>
          <B>Yes and yes.</B> The built-in red light therapy panel can be used during your sauna session, adding skin,
          recovery and energy-focused red light support to your infrared therapy.
        </p>
        <p>
          <B>Eye protection is required</B> for a safe red light therapy experience. Always relax with your eyes directed
          away from the light.
        </p>
      </Prose>
    ),
  },
  {
    q: "Can children use the Glow+ Indoor Infrared Sauna?",
    a: (
      <Prose>
        <p>
          Children must only use the Glow+ <B>under the direct care and supervision of an adult.</B>
        </p>
      </Prose>
    ),
  },
  {
    q: "Can the Glow+ Indoor Infrared Sauna be used outdoors?",
    a: (
      <Prose>
        <p>
          <B>No. The Glow+ is designed for indoor use only</B> and should always be placed on a stable, level surface.
        </p>
      </Prose>
    ),
  },
  {
    q: "What sizes and weights are available?",
    a: (
      <Prose>
        <p>
          The Glow+ is available in <B>1-person and 2-person sizes</B>, so you can choose a solo wellness setup or a little
          more room to share.
        </p>
        <p>
          The 1P sauna measures <B>90 × 90 × 190&nbsp;cm</B> and weighs 91&nbsp;kg, while the 2P sauna measures{" "}
          <B>120 × 90 × 190&nbsp;cm</B> and weighs 103&nbsp;kg.
        </p>
      </Prose>
    ),
  },
  {
    q: "What are the power requirements?",
    a: (
      <Prose>
        <p>
          The 1P sauna requires <B>230&nbsp;V, 50&nbsp;Hz and 7.2&nbsp;A</B>.
        </p>
        <p>
          The 2P sauna requires <B>230&nbsp;V, 50&nbsp;Hz and 8.55&nbsp;A</B>.
        </p>
        <p>Always use the supplied power cable and do not substitute it with an unapproved cord.</p>
      </Prose>
    ),
  },
  {
    q: "How do I care for my Glow+ Indoor Infrared Sauna after use?",
    a: (
      <Prose>
        <p>
          After each session, <B>unplug the sauna, open the door</B> to release heat and moisture, and allow the cabin to
          dry.
        </p>
        <p>
          Place a towel on the bench before use to help protect the wood finish, and keep the sauna in a dry indoor
          environment.
        </p>
      </Prose>
    ),
  },
  {
    q: "How long will it take for my Glow+ Indoor Infrared Sauna to arrive?",
    a: (
      <Prose>
        <p>
          The Glow+ is currently <B>available for pre-order</B>. The estimated delivery timeframe will be displayed on this
          page once confirmed.
        </p>
        <p>
          After you place your order, our team will keep you updated and contact you to{" "}
          <B>arrange a suitable delivery date.</B>
        </p>
      </Prose>
    ),
  },
  {
    q: "Can I get my Glow+ Indoor Infrared Sauna delivered anywhere in Australia?",
    a: (
      <Prose>
        <p>
          <B>Yes. We deliver the Glow+ Indoor Infrared Sauna Australia-wide</B> using trusted delivery partners. After you
          place your order, our team will contact you to coordinate a convenient delivery date.
        </p>
        <p>Delivery timeframes may vary depending on your location and product availability.</p>
      </Prose>
    ),
  },
];
