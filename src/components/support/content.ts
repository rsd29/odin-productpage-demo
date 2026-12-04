// Delivery, payment and warranty details follow the existing FAQ copy. Returns, privacy, terms and security are general
// draft copy pending the client's approved policies.

import type { Category } from "../editorial/topics";

export const PHONE = "1300 423 428";

export const TITLE = "ODIN Support";
export const INTRO =
  "From delivery day to your daily ritual. Find the details you need, with our team here whenever you need a hand.";

/** The topic ids are linked from the footer: /support#id. */
export const TOPICS: Category[] = [
  {
    id: "warranty-information",
    title: "Warranty Information",
    intro: "Built to last. Supported by a team that’s here for you long after delivery.",
    questions: [
      {
        id: "your-product-coverage",
        q: "Your product coverage",
        a: [
          "All Niseko Ice Baths and Glow+ and PureLight Saunas come with a comprehensive 2-year warranty.",
          "Chillers come with a 1-year warranty, with the option to extend coverage to 2 years on eligible chillers. Commercial chillers are not eligible for the 2-year extended warranty.",
        ],
      },
      {
        id: "whats-covered",
        q: "What’s covered",
        a: [
          "Our warranty covers manufacturing defects and motorised, mechanical and electrical parts. Refer to the warranty supplied with your product for the coverage and conditions that apply to your model.",
          "In recognised metro service zones, at-home service is available with qualified technicians and the required parts and labour included.",
        ],
      },
      {
        id: "how-to-get-support",
        q: "How to get support",
        a: [
          `Call ${PHONE} with your order details, product model and a description of the issue. Photos or a short video can help our team understand what’s happening and arrange the next steps.`,
          "We have service partners in Melbourne, Sydney, Brisbane, Adelaide and Perth, along with spare parts to support repairs.",
        ],
      },
      {
        id: "care-that-continues",
        q: "Care that continues",
        a: [
          "Our Lifetime Concierge Service gives you ongoing access to our team for product advice and after-sales guidance, even beyond the warranty period.",
          "For more answers about caring for your ODIN, [explore our FAQs](/faqs#warranty-support).",
        ],
      },
    ],
  },
  {
    id: "shipping-and-returns",
    title: "Shipping and Returns",
    intro: "From our door to yours. Everything you need to know about delivery, setup and getting help with a return.",
    questions: [
      {
        id: "delivery-across-australia",
        q: "Delivery across Australia",
        a: [
          "We ship Australia-wide. In-stock purchases are processed and shipped the next business day. Delivery times depend on your location and the service selected.",
          {
            list: [
              { label: "Melbourne, Sydney & Adelaide:", text: "3–7 business days" },
              { label: "Brisbane & Gold Coast:", text: "5–10 business days" },
              { label: "Regional & remote areas:", text: "Up to 12 business days" },
            ],
          },
          `These timeframes are estimates. For delivery outside a metro area, call ${PHONE} so we can help arrange the best option for your home.`,
        ],
      },
      {
        id: "delivery-and-setup-options",
        q: "Delivery & setup options",
        a: [
          "Room of Choice Delivery is available in most metro areas. We’ll confirm your hallway and doorway dimensions before arrival to help make delivery seamless.",
          "White Glove Delivery is available for an additional fee in Melbourne, Sydney, Brisbane, Adelaide and Perth. Our team delivers, assembles and positions your ice bath, then removes the packaging.",
          "Professional installation can also be arranged separately. Speak with our team about the right service for your product and location.",
        ],
      },
      {
        id: "accessories-and-smaller-items",
        q: "Accessories & smaller items",
        a: [
          "Accessories and smaller items, including filters, cold plunge timers and chiller covers, include free Australia-wide delivery. International shipping is not currently available.",
        ],
      },
      {
        id: "returns-and-delivery-concerns",
        q: "Returns & delivery concerns",
        a: [
          "If your order arrives damaged, something isn’t right, or you’d like to discuss a return, please contact our team with your order number, a description of the issue and any relevant photos.",
          `Call ${PHONE} before arranging return shipping. Our team will talk you through the options and next steps for your order.`,
          "For a product fault or repair, see our [Warranty Information](#warranty-information).",
        ],
      },
    ],
  },
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    intro: "Information about your personal details and where to turn with a privacy question.",
    questions: [
      {
        id: "your-personal-information",
        q: "Your personal information",
        a: [
          "When you place an order or contact ODIN, you provide information such as your name, contact details, delivery address and order details. This information helps us respond to your enquiry and arrange your purchase, delivery and after-sales support.",
        ],
      },
      {
        id: "orders-and-payment-providers",
        q: "Orders & payment providers",
        a: [
          "Completing a purchase involves services such as payment processing and delivery. If you choose a third-party payment option, review that provider’s privacy information alongside its payment terms.",
        ],
      },
      {
        id: "marketing-preferences",
        q: "Marketing preferences",
        a: [
          "If you’ve subscribed to ODIN emails, you can use the unsubscribe link in those emails to update your preferences. For help with your subscription, contact our team.",
        ],
      },
      {
        id: "privacy-questions-and-requests",
        q: "Privacy questions & requests",
        a: [
          `For questions about your personal information, access or correction requests, or a privacy concern, call ${PHONE}. Please describe your request so we can direct it to the right person.`,
          "Please avoid sharing payment card details or other sensitive information in a general enquiry.",
        ],
      },
    ],
  },
  {
    id: "terms-of-use",
    title: "Terms of Use",
    intro: "A few things to know when browsing our website and shopping with ODIN.",
    questions: [
      {
        id: "using-the-odin-website",
        q: "Using the ODIN website",
        a: [
          "This website introduces our products and provides information to help you choose your recovery setup. Please use the website responsibly and respect the content and materials published here.",
        ],
      },
      {
        id: "product-information-and-availability",
        q: "Product information & availability",
        a: [
          "Review the specifications, dimensions, installation requirements and care instructions for your selected model before ordering. Contact our team if you need to confirm compatibility with your home or intended use.",
          "Check the current product page and checkout for pricing, availability, delivery options and the details of your purchase.",
        ],
      },
      {
        id: "payments-and-delivery",
        q: "Payments & delivery",
        a: [
          "Payment options are shown at checkout. Third-party payment services have their own eligibility requirements and terms.",
          "For delivery estimates, setup options and return enquiries, see [Shipping and Returns](#shipping-and-returns).",
        ],
      },
      {
        id: "product-care-and-support",
        q: "Product care & support",
        a: [
          "Follow the instructions supplied with your product for installation, use and maintenance. For a fault or service enquiry, read our [Warranty Information](#warranty-information) or contact our team.",
        ],
      },
      {
        id: "questions-about-your-purchase",
        q: "Questions about your purchase?",
        a: [
          `Speak with our Australian team on ${PHONE} for help understanding product information or the details of your order.`,
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Security Policy",
    intro: "Simple ways to keep your details safe when you shop with ODIN.",
    questions: [
      {
        id: "paying-safely",
        q: "Paying safely",
        a: [
          "Enter payment details only at the checkout on our website, or with the payment provider you choose there. Before you pay, check that the address in your browser is ours.",
          "Afterpay and humm run their own payment services, with their own account and security settings. See [Buy Now Pay Later](/buy-now-pay-later).",
        ],
      },
      {
        id: "keeping-your-details-private",
        q: "Keeping your details private",
        a: [
          "Please don’t send card numbers, passwords or other sensitive information by email, text or social media, or in a general enquiry.",
          "For more about the details you give us, see our [Privacy Policy](#privacy-policy).",
        ],
      },
      {
        id: "checking-a-message-is-from-us",
        q: "Checking a message is from us",
        a: [
          `If an email, text or call about your order seems unusual, don’t open its links or share any details. Call us on ${PHONE} and we’ll check it with you.`,
        ],
      },
      {
        id: "reporting-a-security-concern",
        q: "Reporting a security concern",
        a: [
          `If you notice anything unusual on our website, or think someone has used your details, call ${PHONE} as soon as you can.`,
          "If your card or bank account is involved, contact your bank straight away too.",
        ],
      },
    ],
  },
];
