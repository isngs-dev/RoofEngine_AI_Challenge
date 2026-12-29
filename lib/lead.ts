import { z } from "zod";

export const SERVICES = [
  "Roof Repair",
  "Roof Replacement",
  "Roof Installation",
  "Roof Inspection",
  "Multiple Roofing Services",
  "Other",
] as const;

/**
 * The words beside the consent box. They must match, word for word, the call wording saved for Roof Engine in the
 * admin console (Outreach > Lead intake): that saved text is stored as the proof of what each person agreed to.
 */
export const CALL_CONSENT =
  "I agree that Roof Engine (iSN Business Solutions LLP) may call me at the number above about my inquiry, including with automated technology and an AI assistant. Calls may be recorded. I can ask to stop at any time. Consent is not a condition of purchase.";

// +1 is shared with Canada and the Caribbean. Calls there can be billed as international,
// so a form that triggers calls has to reject them rather than just check for ten digits.
const NON_US_AREA_CODES = new Set(
  ("204 226 236 249 250 257 263 289 306 343 354 365 367 368 382 387 403 416 418 428 431 437 438 450 460 468 474 506 514 519 " +
    "548 579 581 584 587 600 604 613 622 639 647 672 683 705 709 742 753 778 780 782 807 819 825 867 873 879 902 905 942 " + // Canada
    "242 246 264 268 284 345 441 473 649 658 664 721 758 767 784 809 829 849 868 869 876 " + // Caribbean, Bermuda
    "800 822 833 844 855 866 877 888 900" // toll-free, premium
  ).split(" "),
);

/** Returns the number as +1XXXXXXXXXX, or null when it is not a callable US number. */
export function toUsE164(input: string): string | null {
  if (/[^\d\s().+-]/.test(input)) return null;
  let digits = input.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  // Area code and exchange both start 2-9 and are never N11 (911, 411...).
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return null;
  const area = digits.slice(0, 3);
  const exchange = digits.slice(3, 6);
  if (/^.11$/.test(area) || /^.11$/.test(exchange) || NON_US_AREA_CODES.has(area)) return null;
  return `+1${digits}`;
}

/** Formats as the visitor types: (512) 555-0134 */
export function formatUsPhone(input: string): string {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const text = (missing: string, max = 120) => z.string().trim().min(2, missing).max(max, `Keep this under ${max} characters.`);

/** One schema for the browser and the API route. */
export const leadSchema = z.object({
  fullName: text("Enter your full name."),
  companyName: text("Enter your roofing company's name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your business email.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Enter a valid email, like name@company.com.")),
  phone: z
    .string()
    .trim()
    .min(1, "Enter the phone number we should call.")
    .refine((v) => toUsE164(v) !== null, "Enter a valid 10-digit US phone number."),
  serviceArea: text("Enter the city, state or area you serve."),
  services: z.enum(SERVICES, "Choose the service that fits best."),
  consent: z.literal(true, "Tick this box so our AI assistant may call you."),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type LeadField = keyof LeadInput;

/** What POST /api/challenge answers. Only "call_initiated" may be shown as success. */
export type ChallengeResponse =
  | { status: "call_initiated" }
  | { status: "not_configured" | "call_failed" | "call_unconfirmed"; leadSaved: boolean }
  | { status: "already_requested" | "rate_limited" | "rejected" }
  | { status: "invalid"; fieldErrors: Partial<Record<LeadField, string[]>> };
