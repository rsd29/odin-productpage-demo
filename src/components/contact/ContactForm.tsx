"use client";

import { useId, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { BODY, MID } from "../editorial/type";
import { PHONE } from "../support/content";
import { Button } from "../ui/Button";

// Laid out after revelsaunas.com.au/pages/contact: "How can we help?" in a raised panel with the form.
// In ODIN's dark style, with boxed fields. Warranty claims come through the form too ("Warranty claim").

type FieldName = "firstName" | "lastName" | "phone" | "email" | "type" | "detail" | "image";
type Errors = Partial<Record<FieldName, string>>;

/** What the enquiry is about. */
const ENQUIRY_TYPES = [
  { id: "product", label: "Product question" },
  { id: "order", label: "Order or delivery" },
  { id: "warranty", label: "Warranty claim" },
  { id: "support", label: "Setup, care or support" },
  { id: "showroom", label: "Showroom visit" },
  { id: "previous", label: "Previous ODIN purchase" },
  { id: "other", label: "Something else" },
] as const;

/** The query only changes by navigating, which remounts the form, so there's nothing to subscribe to. */
const noSubscribe = () => () => {};
/** ?type=previous (from the new ownership pages) opens the form on that type of enquiry. */
const typeFromUrl = () => {
  const t = new URLSearchParams(window.location.search).get("type");
  return ENQUIRY_TYPES.some((e) => e.id === t) ? t : null;
};

/** The largest photo accepted, in MB. The upload itself is being built separately; it must enforce this too. */
const MAX_MB = 25;

const FIELD =
  "w-full rounded-[6px] border border-olive-grey-line bg-ink px-4 font-sans text-[16px] font-light text-odin-cream outline-none transition-colors placeholder:text-muted-on-dark/60 hover:border-[#7a776d] focus:border-odin-cream aria-invalid:border-[#f0a58f]";
const ERROR = "text-body pt-2 text-[#f0a58f]";
/** A required field's marker. */
const Required = () => (
  <span aria-hidden className="text-[#f0a58f]">
    *
  </span>
);

/** Each check returns what to fix, or nothing. */
const CHECKS: Record<Exclude<FieldName, "image">, (v: string) => string | undefined> = {
  firstName: (v) => (v ? undefined : "Enter your first name."),
  lastName: () => undefined,
  phone: (v) => {
    if (!v) return undefined;
    const digits = v.replace(/\D/g, "").length;
    return /^\+?[\d\s().-]+$/.test(v) && digits >= 8 && digits <= 15 ? undefined : "Enter a valid phone number, such as 0400 000 000.";
  },
  email: (v) => {
    if (!v) return "Enter your email address.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? undefined : "Enter a valid email address, such as name@example.com.";
  },
  type: (v) => (v ? undefined : "Choose the type of enquiry."),
  detail: () => undefined,
};
const checkImage = (f: File | null) => {
  if (!f) return undefined;
  if (!f.type.startsWith("image/")) return "Choose an image file, such as a JPG or PNG.";
  return f.size > MAX_MB * 1024 * 1024 ? `Choose an image under ${MAX_MB} MB.` : undefined;
};

const ORDER: FieldName[] = ["firstName", "lastName", "phone", "email", "type", "detail", "image"];

/**
 * The enquiry form in its panel. Not connected yet: submitting checks the fields,
 * then says the message hasn't been sent, and keeps what was entered.
 */
export function ContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);
  const urlType = useSyncExternalStore(noSubscribe, typeFromUrl, () => null);
  const [chosenType, setType] = useState<string | null>(null);
  const type = chosenType ?? urlType ?? "";
  const [image, setImage] = useState<File | null>(null);

  const fieldId = (name: FieldName) => `${id}-${name}`;
  const errorId = (name: FieldName) => `${id}-${name}-error`;
  /** Props tying a field to its label and error message. */
  const describe = (name: FieldName) => ({
    id: fieldId(name),
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? errorId(name) : undefined,
    onChange: () => edited(name),
  });

  const edited = (name: FieldName) => {
    setChecked(false);
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found: Errors = { image: checkImage(image) };
    for (const [name, check] of Object.entries(CHECKS) as [keyof typeof CHECKS, (v: string) => string | undefined][]) {
      found[name] = check(String(data.get(name) ?? "").trim());
    }
    setErrors(found);
    const first = ORDER.find((n) => found[n]);
    if (first) {
      setChecked(false);
      (first === "image" ? fileInput.current : form.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(first))}`))?.focus();
      return;
    }
    // Send `data` (with the photo) to the enquiry inbox here, once there is one, and show the outcome instead of the note.
    setChecked(true);
  };

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setImage(f);
    setChecked(false);
    setErrors((prev) => ({ ...prev, image: checkImage(f) }));
  };

  const removeImage = () => {
    setImage(null);
    if (fileInput.current) fileInput.current.value = "";
    edited("image");
    fileInput.current?.focus();
  };

  const errorFor = (name: FieldName) =>
    errors[name] ? (
      <p id={errorId(name)} className={ERROR}>
        {errors[name]}
      </p>
    ) : null;

  const field = (name: FieldName, label: string, control: ReactNode, required = false) => (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={fieldId(name)} className="text-body text-odin-cream">
        {label}
        {required && <Required />}
      </label>
      {control}
      {errorFor(name)}
    </div>
  );

  return (
    // The panel: a step lighter than the page, like a card.
    <div className="min-w-0 rounded-[16px] bg-ink-raised p-12 max-lg:rounded-[10px] max-lg:p-6">
        <div className="mb-8 flex flex-col gap-4 max-lg:mb-6 max-lg:gap-3">
          <h2 className={MID}>How Can We Help?</h2>
          <p className={`${BODY} max-w-[620px]`}>
            We’d love to hear from you. Use the form to send us an enquiry, feedback or a warranty claim.
          </p>
        </div>

        {/* noValidate: the messages here replace the browser's own. scroll-mt clears the compact header. */}
        <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-6 max-lg:gap-5">
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            {field("firstName", "First name", <input {...describe("firstName")} type="text" autoComplete="given-name" required className={`${FIELD} h-[52px]`} />, true)}
            {field("lastName", "Last name", <input {...describe("lastName")} type="text" autoComplete="family-name" className={`${FIELD} h-[52px]`} />)}
          </div>
          {field("phone", "Phone number", <input {...describe("phone")} type="tel" autoComplete="tel" className={`${FIELD} h-[52px]`} />)}
          {field("email", "Email", <input {...describe("email")} type="email" autoComplete="email" required className={`${FIELD} h-[52px]`} />, true)}
          {field(
            "type",
            "Type of enquiry",
            <span className="relative block">
              <select
                {...describe("type")}
                required
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  edited("type");
                }}
                className={`${FIELD} h-[52px] cursor-pointer appearance-none pr-12 ${type ? "" : "text-muted-on-dark"}`}
              >
                <option value="" disabled>
                  Please select
                </option>
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t.id} value={t.id} className="text-odin-grey">
                    {t.label}
                  </option>
                ))}
              </select>
              <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-odin-cream">
                <path d="m3.5 5.25 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>,
            true,
          )}
          {field("detail", "Detail of enquiry", <textarea {...describe("detail")} rows={5} className={`${FIELD} min-h-[140px] resize-y py-3 leading-[1.5]`} />)}

          {/* Photo (optional): the real file input stays focusable but hidden; its label is the visible button. */}
          <div className="flex flex-col gap-2">
            <span id={`${id}-image-label`} className="text-body text-odin-cream">
              Image (optional, max {MAX_MB} MB)
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <input
                ref={fileInput}
                id={fieldId("image")}
                name="image"
                type="file"
                accept="image/*"
                onChange={pick}
                aria-labelledby={`${id}-image-label`}
                aria-describedby={`${id}-image-hint${errors.image ? ` ${errorId("image")}` : ""}`}
                aria-invalid={errors.image ? true : undefined}
                className="peer sr-only"
              />
              <label
                htmlFor={fieldId("image")}
                className="text-label-md inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-olive-grey-line px-5 text-odin-cream transition-colors hover:border-odin-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-odin-cream"
              >
                <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 11V2.5M4.5 6 8 2.5 11.5 6M2.5 10.5v3h11v-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {image ? "Choose a different image" : "Choose an image"}
              </label>
              {image ? (
                <span className="text-body flex min-w-0 items-center gap-3 text-odin-cream">
                  <span className="min-w-0 truncate">{image.name}</span>
                  <button
                    type="button"
                    onClick={removeImage}
                    className="shrink-0 cursor-pointer text-odin-cream underline underline-offset-4 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream"
                  >
                    Remove<span className="sr-only"> {image.name}</span>
                  </button>
                </span>
              ) : (
                <span id={`${id}-image-hint`} className="text-body text-muted-on-dark">
                  A photo of your space or product.
                </span>
              )}
            </div>
            {errorFor("image")}
          </div>

          <div className="flex flex-col items-start gap-4 pt-2">
            <Button type="submit" variant="inverse" className="px-9 [--color-odin-cream:#fef7ef] max-sm:w-full">
              Submit
            </Button>
            <p role="status" className={BODY}>
              {checked && (
                <>
                  This form isn’t connected in this demo, so your message hasn’t been sent. Please call us on{" "}
                  <a href={`tel:${PHONE.replace(/ /g, "")}`} className="whitespace-nowrap text-odin-cream underline underline-offset-4 hover:opacity-70">
                    {PHONE}
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        </form>
    </div>
  );
}
