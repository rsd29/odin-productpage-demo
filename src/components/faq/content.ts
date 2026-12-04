// Copy: the client's "Odin FAQs", word for word, with ODIN in capitals as everywhere on the site. Answers are
// plain data (not JSX), so the page, its search and the structured data for search engines share one source.

import { SHOWROOM, type Category } from "../editorial/topics";

/** The number in the client's FAQ copy. The rest of the site uses 1300 423 428: to be confirmed. */
export const PHONE = "1300 888 669";
export const TITLE = "ODIN FAQs";
export const INTRO =
  "Everything you need to know about our premium ice baths, saunas, delivery, warranty, and hot-cold recovery therapy.";

export const CATEGORIES: Category[] = [
  {
    id: "product-features",
    title: "Product & Features",
    questions: [
      {
        id: "what-makes-odin-different",
        q: "What makes ODIN different?",
        a: [
          "It’s not just about the products — it’s about the people and the legacy behind them. Backed by over 17 years through our sister brand, Masseuse Massage Chairs, we’ve helped more than 30,000 Australians restore their health and wellbeing. That trust is the foundation we’ve built ODIN on.",
          {
            list: [
              "World-class support that continues long after purchase",
              "Expert knowledge dedicated to recovery and long-term health",
              "Industry-leading warranties to protect your investment",
              "Proudly Australian & family-owned",
            ],
          },
          "When you choose ODIN, you’re choosing more than an ice bath or sauna — you’re choosing a brand committed to helping you perform, recover, and live better.",
        ],
      },
      {
        id: "easy-to-set-up",
        q: "Are your ice baths and saunas easy to set up and use?",
        a: [
          "Absolutely. Every ODIN product is designed with simplicity in mind — even if it’s your very first ice bath or sauna.",
          "Our Niseko Ice Baths, along with the Glow+ and PureLight Saunas, are straightforward to set up — and if you’d rather not lift a finger, our team can take care of the full installation for you.",
          "No stress, no confusing manuals — just a seamless setup so you can focus on what matters most: your recovery.",
        ],
      },
      {
        id: "adjustable-settings",
        q: "Do your products come with adjustable settings?",
        a: [
          "Yes — all of our products put you in control.",
          "For our Niseko Ice Baths, our 1HP chiller lets you set the water temperature anywhere from an icy 3 °C right up to 35 °C for warm-water recovery. With our Glow+ and PureLight Saunas, you can adjust both time and temperature — from 30 °C up to 70 °C on the Glow+ and up to 70 °C (recommended 37 °C–55 °C) on the PureLight — so every session matches your comfort and recovery goals.",
          "Whether you’re easing in or chasing peak performance, you’ll always have the flexibility to recover your way.",
        ],
      },
      {
        id: "space-at-home",
        q: "How much space do I need at home?",
        a: [
          "Not much at all — our products are designed to fit seamlessly into most homes.",
          {
            list: [
              {
                label: "Ice Baths:",
                text: "Allow about 1 m of clearance behind the chiller so the fan can run efficiently, while still keeping the setup compact and comfortable.",
              },
              {
                label: "Saunas:",
                text: "Designed for indoor use only on a stable, level surface in a dry, well-ventilated space with a small amount of breathing room (such as 90 × 90 × 190 cm for the Glow+ 1P up to 163 × 105 × 195 cm for the PureLight 3P).",
              },
            ],
          },
          "Every model is thoughtfully designed to be space-efficient, giving you a complete recovery setup without taking over your home.",
        ],
      },
      {
        id: "apartments-and-smaller-spaces",
        q: "Are they suitable for apartments or smaller spaces?",
        a: [
          "Yes — we have several models designed with compact living in mind.",
          "For ice baths, the Niseko Solo is a space-efficient choice, needing only enough room for the chiller plus around 1 m of clearance for proper airflow. Our chillers run quietly, so you won’t disturb neighbours — ideal for apartment living. For saunas, our compact Glow+ and PureLight models are versatile options that fit comfortably indoors. If placing on a balcony, be sure to check your building’s weight limits.",
          "With these compact models, you can enjoy the full hot-cold recovery experience without needing a huge amount of space.",
        ],
      },
      {
        id: "temperatures",
        q: "What temperatures do the ice baths/saunas reach?",
        a: [
          "Our products are built to deliver the full spectrum of deliberate cold and heat therapy.",
          "With the Niseko Ice Bath’s 1HP chiller, you can set the water anywhere from a brisk 3 °C cold plunge up to 35 °C. Both our Glow+ and PureLight Indoor Infrared Saunas reach up to 70 °C (with an adjustable range of 30 °C–70 °C on the Glow+ and a recommended 37 °C–55 °C operating range on the PureLight), offering a gentle, deep-penetrating warmth that relaxes muscles and boosts circulation and recovery.",
          "Whichever you choose, you’ll have the full benefits of hot and cold therapy at home.",
        ],
      },
    ],
  },
  {
    id: "delivery-setup",
    title: "Delivery & Setup",
    questions: [
      {
        id: "delivery-times",
        q: "How long does delivery take?",
        a: [
          "If your purchase is in stock, we’ll process and ship it the next business day. Most customers receive their delivery within just a few days, so you can up your recovery game asap.",
          "Delivery times vary depending on where you live:",
          {
            list: [
              { label: "Melbourne, Sydney, Adelaide:", text: "3–7 business days*" },
              { label: "Brisbane & Gold Coast:", text: "5–10 business days*" },
              { label: "Regional & remote areas:", text: "Up to 12 business days*" },
            ],
          },
          `We ship Australia-wide, and if you’re outside a metro area, just give us a call on ${PHONE} and we’ll help arrange the best delivery option for your home.`,
        ],
      },
      {
        id: "white-glove-delivery",
        q: "What’s included with White Glove Delivery?",
        a: [
          "No need to lift a finger. Our White Glove Delivery service is available in Melbourne, Sydney, Brisbane, Adelaide, and Perth, providing a seamless start to your recovery journey. For an additional fee, our expert team will:",
          {
            list: [
              "Carefully deliver your new ice bath",
              "Professionally assemble and position it in your chosen space",
              "Remove and dispose of all packaging, leaving your area clean and ready to use",
            ],
          },
          "It’s the stress-free way to ensure your product is set up perfectly and ready for years of safe, effective recovery.",
        ],
      },
      {
        id: "room-of-choice-delivery",
        q: "What’s included with Room of Choice Delivery?",
        a: [
          "Available for most metro areas. To ensure a seamless experience, our delivery team will place your new ice bath or sauna in your room of choice. We will simply confirm the dimensions of your hallways and doorways prior to arrival to ensure a smooth delivery.",
        ],
      },
      {
        id: "installation",
        q: "Can I install it myself, or do I need a professional?",
        a: [
          "All of our products are designed for simple, user-friendly setup.",
          "Our Ice baths are quick and straightforward to assemble. Our Saunas take a little longer but are still very manageable — we recommend having an extra set of hands for the larger models.",
          { heading: "Professional Installation and Set-Up" },
          "Need help putting together your new ice bath or sauna? Our professional installation partners are here to help.",
          "Please note that this is a bespoke service and is not included in the product price. It’s booked separately and may happen on a different day. Don’t worry, though—we’ll reach out after you purchase to coordinate everything for you.",
        ],
      },
      {
        id: "international-shipping",
        q: "Do you offer international shipping?",
        a: [
          "At this stage, we don’t offer international shipping — but it’s something we’re working toward. Keep an eye on our website and socials for updates as we expand.",
        ],
      },
      {
        id: "smaller-items",
        q: "Is delivery free for smaller items?",
        a: [
          "Yes. We offer free Australia-wide delivery on accessories and smaller items, including filters, cold plunge timers and chiller covers.",
        ],
      },
    ],
  },
  {
    id: "warranty-support",
    title: "Warranty & Support",
    questions: [
      {
        id: "warranty",
        q: "What warranty comes with my product?",
        a: [
          "Our warranty coverage varies by product. All Niseko Ice Baths and our Glow+ and PureLight Saunas come with a comprehensive 2-year warranty.",
          "All chillers come with a 1-year warranty, with the option to extend coverage to 2 years on eligible chillers. Commercial chillers are not eligible for the 2-year extended warranty.",
          "Our warranties cover manufacturer defects, reasonable wear and tear with proper use, and motorised, mechanical and electrical parts. If you’re in one of our recognised metro zones, you’ll also enjoy our exclusive at-home service, with qualified technicians coming to you and all required parts and labour included.",
        ],
      },
      {
        id: "lifetime-concierge",
        q: "What is the Lifetime Concierge Service?",
        a: [
          "Our Lifetime Concierge Service is ongoing customer care that goes beyond the warranty. From product advice to after-sales support, you’ll always have direct access to our expert team whenever you need guidance or assistance.",
        ],
      },
      {
        id: "consultation",
        q: "How do I book a one-on-one consultation with the team?",
        a: [`Easy — just call us on ${PHONE} or email us, and we’ll arrange a time that works for you.`],
      },
      {
        id: "repair-or-replacement",
        q: "What happens if I need a repair or replacement?",
        a: [
          "We have service partners across Melbourne, Sydney, Brisbane, Adelaide, and Perth, plus a full stock of spare parts. If there’s ever an issue, contact us and we’ll organise a callout to get you back up and running quickly.",
        ],
      },
    ],
  },
  {
    id: "payment-trials",
    title: "Payment & Trials",
    questions: [
      {
        id: "payment-plans",
        q: "Do you offer payment plans or Buy Now, Pay Later options?",
        a: [
          "Yes! We offer flexible payment options through Afterpay and humm, so you can enjoy your new ODIN product now and pay over time.",
          { heading: "Afterpay" },
          "Shop now and pay in instalments with Afterpay. Simply select Afterpay at checkout and follow the prompts to complete your purchase.",
          { heading: "humm" },
          "With humm, you can enjoy your new ODIN product now and pay it off later — with no interest, ever. Getting started is easy:",
          {
            ordered: true,
            list: [
              "Download the humm app from the App Store or Google Play.",
              "Apply in minutes and get approved.",
              "Relax now, pay later in flexible instalments.",
            ],
          },
          "To be eligible for humm, you’ll need to be over 18, an Australian resident, and meet humm’s eligibility criteria.",
          "Eligibility, spending limits and payment terms vary between payment providers. Please refer to the relevant provider for full terms and conditions.",
        ],
      },
    ],
  },
  {
    id: "science-wellness",
    title: "Science & Wellness Benefits",
    questions: [
      {
        id: "backed-by-science",
        q: "Are ice baths and saunas really backed by science?",
        a: [
          "Yes. Cold and heat therapy have been researched for decades, and studies consistently show they deliver real benefits for both body and mind. Ice baths can help reduce inflammation, improve circulation, and support faster muscle recovery. Saunas — whether traditional steam or infrared — have been linked to better cardiovascular health, improved sleep, reduced stress, and even longevity benefits. These aren’t just wellness fads — they’re evidence-based practices trusted by athletes, health professionals, and everyday people alike.",
        ],
      },
      {
        id: "how-often",
        q: "How often should I use them for best results?",
        a: [
          "For most people, 2–4 sessions per week is enough to feel noticeable benefits. Some athletes and wellness enthusiasts use them more frequently, depending on their training or lifestyle. Like exercise, consistency is key — regular use is better than occasional use, and the best routine is the one you can realistically stick to.",
        ],
      },
      {
        id: "safe-every-day",
        q: "Are they safe to use every day?",
        a: [
          "Yes, for most healthy adults, daily use is safe and beneficial. The key is listening to your body and easing in gradually, especially if you’re new to ice baths or saunas. Sessions can be adjusted in both length and intensity so they suit your comfort and goals. If you’re pregnant, have a heart condition, or any ongoing health concerns, we recommend checking with your doctor before making them part of your daily routine.",
        ],
      },
      {
        id: "recovery-stress-sleep",
        q: "What are the benefits for recovery, stress, and sleep?",
        a: [
          {
            list: [
              {
                label: "Recovery:",
                text: "Ice baths reduce inflammation, ease sore muscles, and shorten recovery time, while saunas improve circulation, loosen tight muscles, and support tissue repair.",
              },
              {
                label: "Stress:",
                text: "Both hot and cold exposure activate the nervous system in ways that build resilience and help reduce overall stress levels.",
              },
              {
                label: "Sleep:",
                text: "Many people find sauna use in particular promotes deeper, more restful sleep thanks to its calming effects and the natural temperature drop your body experiences afterwards.",
              },
            ],
          },
        ],
      },
      {
        id: "do-i-need-to-be-an-athlete",
        q: "Do I need to be an athlete to see results?",
        a: [
          "Not at all. While athletes use ice baths and saunas to recover faster and perform better, the benefits extend to everyone. Many people use them to reduce stress, boost mental clarity, improve sleep, or simply feel better day to day. Whether you’re training for a marathon, working long hours, or just looking for a way to switch off and recharge, you’ll still see the benefits.",
        ],
      },
    ],
  },
  {
    id: "general-enquiries",
    title: "General Enquiries",
    questions: [
      {
        id: "speak-to-someone",
        q: "Can I speak to someone before I buy?",
        a: [
          `Absolutely. We know purchasing an ice bath or sauna can be a big decision, so we encourage you to give us a call on ${PHONE}. Our friendly team will answer any questions, talk you through the options, and make sure you’re confident before you buy.`,
        ],
      },
      {
        id: "where-products-are-from",
        q: "Where are your products from?",
        a: [
          "Our products are proudly designed here in Australia, with manufacturing carefully managed through trusted international partners who meet our strict quality standards. This approach allows us to combine Australian innovation with world-class production — ensuring you get a product that’s reliable, durable, and built for long-term performance.",
        ],
      },
      {
        id: "showroom",
        q: "Do you have a showroom or store I can visit?",
        a: [
          `Yes! You can visit us at ${SHOWROOM}, just around the corner from the South Melbourne Market. Here, you can see and experience our products in person, ask questions, and get advice directly from our team.`,
        ],
      },
      {
        id: "stay-updated",
        q: "How can I stay updated on new products or offers?",
        a: [
          "The best way is to follow us on Instagram and Facebook, where we share new product launches, expert recovery tips, and behind-the-scenes content you won’t find anywhere else. You can also sign up to our email newsletter for exclusive offers and early access to the latest arrivals, delivered straight to your inbox. That way, you’ll always be first to know what’s new.",
        ],
      },
    ],
  },
];
