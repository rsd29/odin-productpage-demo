// Buy Now Pay Later page. The details follow the FAQ copy.

import type { Question } from "../editorial/topics";
import { PHONE } from "./content";

export const TITLE = "Buy Now Pay Later";
export const INTRO = "Make room for recovery, with flexible ways to pay for your ODIN.";

export const SECTIONS: Question[] = [
  {
    id: "flexible-ways-to-pay",
    q: "Flexible ways to pay",
    a: [
      "We offer payment options through Afterpay and humm, so you can pay for your ODIN purchase over time. Available options are shown at checkout.",
    ],
  },
  {
    id: "afterpay",
    q: "Afterpay",
    a: [
      "Select Afterpay at checkout and follow the prompts to complete your purchase in instalments. Approval, spending limits and payment terms are determined by Afterpay.",
    ],
  },
  {
    id: "humm",
    q: "humm",
    a: [
      "Apply through the humm app, then follow the provider’s steps to use an approved payment plan for your purchase. You’ll need to be over 18, an Australian resident and meet humm’s eligibility criteria.",
    ],
  },
  {
    id: "before-choosing-a-payment-plan",
    q: "Before choosing a payment plan",
    a: [
      "Eligibility, spending limits, fees and repayment terms vary between providers. Read the provider’s current terms and payment schedule before completing your purchase.",
      `Need help with the checkout options? Call our team on ${PHONE}.`,
    ],
  },
];
