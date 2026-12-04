// Copy: the client's "New Ownership FAQs" (launch content), word for word, with ODIN in capitals as everywhere
// on the site. Its link placeholders are written as links to the matching pages. Two gaps in the copy are left
// out until confirmed: the specific product improvements, and the showroom's opening date and hours.

import { SHOWROOM, type Category } from "../editorial/topics";
import { CONTACT_PREVIOUS_CUSTOMER, NISEKO_COLLECTION } from "../product/routes";

export const TITLE = "ODIN Ice Baths: New Ownership FAQs";
export const INTRO =
  "ODIN Ice Baths has entered a new chapter under the ownership of Michael Clark and Masseuse Health Co.";
/** Under the banner. */
export const LEAD =
  "Whether you’re considering your first ODIN ice bath, already own one or have questions about a previous purchase, we’ve put together some answers to help.";

const SUPPORT = `[Request product support](${CONTACT_PREVIOUS_CUSTOMER})`;

export const CATEGORIES: Category[] = [
  {
    id: "meet-the-new-odin",
    title: "Meet the New ODIN",
    questions: [
      {
        id: "who-owns-odin",
        q: "Who owns ODIN Ice Baths now?",
        a: [
          "The ODIN brand has been acquired by Michael Clark, owner of Masseuse Health Co and Masseuse Massage Chairs.",
          "With 17 years of experience in the Australian health and wellness industry, Michael and his team bring established manufacturing relationships, operational expertise and dedicated Australian customer support to ODIN.",
        ],
      },
      {
        id: "same-company",
        q: "Is ODIN the same company as before?",
        a: [
          "ODIN is now under new ownership, following the acquisition of its brand and intellectual property.",
          "The new ODIN operates as a separate business under Masseuse Health Co, with new operational, fulfilment and customer support arrangements.",
        ],
      },
      {
        id: "whats-changing",
        q: "What’s changing under the new ownership?",
        a: [
          "Masseuse Health Co is bringing its experience and resources to every stage of the customer experience, from manufacturing and delivery to warranties and ongoing support.",
          "Products will be ready to ship before they’re sold, with clear delivery timeframes and dependable after-sales care.",
          "Our ambition is to build ODIN into one of the world’s leading ice bath brands, with the quality, performance and service to match its distinctive design.",
        ],
      },
      {
        id: "product-changes",
        q: "What’s changing about ODIN’s products?",
        a: [
          "We’re preserving the distinctive design and craftsmanship that made ODIN stand out, while strengthening the manufacturing, quality assurance and ongoing customer support behind our products.",
          "Under Masseuse Health Co, ODIN’s designs will be supported by established manufacturing partners and rigorous quality standards.",
        ],
      },
      {
        id: "buy-now-delivery",
        q: "Can I buy an ODIN ice bath now, and how long will delivery take?",
        a: [
          "Yes! You can browse the current ODIN range and check availability on our website.",
          "Our approach under the new ownership is to have products ready to ship before they’re sold. Delivery timeframes depend on your location and the product ordered, with estimated delivery information provided at checkout.",
          `[Shop ODIN Ice Baths](${NISEKO_COLLECTION}) · [Delivery information](/support#shipping-and-returns)`,
        ],
      },
      {
        id: "deposit",
        q: "Will I need to pay a deposit and wait for my ice bath to be manufactured?",
        a: [
          "Our new fulfilment model means products will be ready to ship before they’re sold. You can check product availability and estimated delivery timeframes before completing your purchase.",
        ],
      },
      {
        id: "see-before-buying",
        q: "Can I see an ODIN ice bath before purchasing?",
        a: [
          "You can explore the ODIN range and speak directly with our team at our South Melbourne showroom.",
          { list: [{ label: "Address:", text: SHOWROOM }, { label: "Opening date:", text: "To be confirmed" }] },
          "[Showroom details](/contact)",
        ],
      },
      {
        id: "warranty-support",
        q: "What warranty and after-sales support comes with a new ODIN ice bath?",
        a: [
          "Every new ODIN purchase is backed by a product warranty and ongoing support from our Australian customer care team.",
          "You’ll find the applicable warranty terms on each product page, including what’s covered and how to request assistance.",
          "These warranties are in addition to your rights under Australian Consumer Law.",
          "[Warranty terms](/support#warranty-information) · [Returns and cancellations](/support#shipping-and-returns) · [Contact customer support](/contact)",
        ],
      },
      {
        id: "previous-management",
        q: "Is the previous ODIN management still involved?",
        a: [
          "No. The previous owners, directors and management are not involved in the new business.",
          "ODIN is now under the ownership of Michael Clark, with an experienced team from Masseuse Health Co overseeing its operations and customer support.",
        ],
      },
    ],
  },
  {
    id: "previous-customers",
    title: "Support for Previous ODIN Customers",
    intro:
      "We recognise that the collapse of the previous ODIN business had a significant impact on many customers. We’re committed to providing practical assistance to those left out of pocket and helping existing ODIN owners access the support they need.",
    questions: [
      {
        id: "what-happened",
        q: "What happened to the previous ODIN business?",
        a: [
          "The previous ODIN Ice Baths business entered voluntary administration in April 2025, leaving customers with unfulfilled orders, financial losses and unresolved product issues.",
          "The ODIN brand and intellectual property have since been acquired under new ownership.",
          "Purchases made with the previous business remain separate from those made under the new ownership. Information about the assistance available to affected customers is provided below.",
        ],
      },
      {
        id: "order-never-arrived",
        q: "I paid for an ODIN ice bath that never arrived. Can I get my order or money back?",
        a: [
          "Orders and payments made with the previous ODIN business did not transfer to the new business as part of the acquisition.",
          "If you’re seeking to recover your original payment, you may be able to lodge a claim through the former company’s insolvency process or seek recovery through your payment provider, depending on your circumstances.",
          "However, we recognise the financial impact this has had on affected customers and are committed to providing practical assistance.",
          "If you paid for an ice bath that never arrived, please send us your original order confirmation and proof of payment, if available. Our team will review your circumstances and talk you through the assistance available to you.",
          `[Request assistance with a previous order](${CONTACT_PREVIOUS_CUSTOMER})`,
        ],
      },
      {
        id: "repairs-parts",
        q: "I own an ODIN ice bath purchased from the previous business. Can I get repairs or replacement parts?",
        a: [
          "We want to help you get your ODIN back in action.",
          "Depending on your model and the issue you’re experiencing, assistance may include servicing, repairs, replacement chillers or spare parts.",
          "Send us your product details, a description of the problem and photos if you have them. Our team will review your enquiry and let you know what options are available.",
          SUPPORT,
        ],
      },
      {
        id: "original-warranty",
        q: "Is my original ODIN warranty still valid?",
        a: [
          "Warranties issued by the previous ODIN business are separate from those provided under the new ownership. The previous company’s warranty obligations were not transferred as part of the acquisition.",
          "However, if you’re having trouble with an existing ODIN ice bath, we still want to help. Depending on the issue, we may be able to assist with repairs, replacement parts or servicing.",
          "Please include your original purchase details and a description of the problem when contacting our team.",
          SUPPORT,
        ],
      },
    ],
  },
];
