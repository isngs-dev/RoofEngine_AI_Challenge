"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ChevronDown, LoaderCircle, PhoneCall } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useForm, useWatch, type UseFormRegisterReturn } from "react-hook-form";
import { CALL_CONSENT, formatUsPhone, leadSchema, SERVICES, type ChallengeResponse, type LeadField, type LeadInput } from "@/lib/lead";
import { GableWave } from "./gable-wave";

const FIELDS = Object.keys(leadSchema.shape) as LeadField[];
const DETAILS = FIELDS.filter((f) => f !== "consent"); // the box is not one of the "six details"
const EMPTY = { fullName: "", companyName: "", email: "", phone: "", serviceArea: "", services: "" as LeadInput["services"], consent: false as LeadInput["consent"] };
const BARS = 48;

const noop = () => () => {};

const saved = (yes: boolean) => (yes ? " We received your details." : " Your details were not saved.");

function failureMessage(r: ChallengeResponse | null): string {
  switch (r?.status) {
    case "not_configured":
      return "AI calling isn't switched on for this site yet, so no call was placed." + saved(r.leadSaved);
    case "call_failed":
      return "We couldn't start your call." + saved(r.leadSaved) + " Please try again in a moment.";
    case "call_unconfirmed":
      return "We couldn't confirm that your call started. Keep your phone nearby, and if it doesn't ring, try again in 10 minutes.";
    case "already_requested":
      return "A call to this number was requested in the last 10 minutes. If your phone didn't ring, try again shortly.";
    case "rate_limited":
      return "Too many attempts from your connection. Please wait 10 minutes and try again.";
    default:
      return "Something went wrong, and we can't confirm a call was placed. Check your connection and try again.";
  }
}

export function LeadForm() {
  const { register, handleSubmit, setError, control, formState } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: "onTouched",
    defaultValues: EMPTY,
  });
  const { errors, isSubmitting } = formState;
  const [failure, setFailure] = useState<string | null>(null);
  const [calling, setCalling] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);

  // False until React has taken over. A click before that would be a native submit that reloads the page.
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const values = useWatch({ control });
  const done = DETAILS.filter((f) => leadSchema.shape[f].safeParse(values[f]).success).length;

  useEffect(() => {
    if (calling) confirmation.current?.focus();
  }, [calling]);

  const submit = handleSubmit(async (data, event) => {
    const website = new FormData(event?.target as HTMLFormElement).get("website"); // honeypot
    setFailure(null);
    let result: ChallengeResponse | null = null;
    try {
      const res = await fetch("/api/challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website }),
      });
      result = (await res.json()) as ChallengeResponse;
    } catch {
      // Network error or a non-JSON answer: handled as unknown below.
    }
    if (result?.status === "call_initiated") return setCalling(true);
    if (result?.status === "invalid") {
      Object.entries(result.fieldErrors).forEach(([name, messages], i) => setError(name as LeadField, { message: messages?.[0] }, { shouldFocus: i === 0 }));
      return;
    }
    setFailure(failureMessage(result));
  });

  // Registered in display order: after a failed submit, focus goes to the first registered field with an error.
  const fields = Object.fromEntries(FIELDS.map((f) => [f, register(f)])) as Record<LeadField, UseFormRegisterReturn>;
  const props = (name: LeadField) => ({
    ...fields[name],
    id: name,
    className: "field",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    "aria-required": true,
  });

  return (
    <div className="overflow-hidden rounded-md bg-white shadow-[0_40px_80px_-48px_rgb(16_29_53/0.6)] ring-1 ring-line">
      <div className="relative overflow-hidden bg-navy px-6 pt-7 text-white sm:px-10 sm:pt-9">
        {calling ? (
          <div className="py-10 sm:py-16">
            <PhoneCall size={40} className="text-orange" aria-hidden="true" />
            <h3 ref={confirmation} tabIndex={-1} className="mt-6 text-3xl outline-none sm:text-4xl">Your challenge is about to begin!</h3>
            <p role="status" className="mt-4 max-w-md text-lg text-mist">Keep your phone nearby. Your AI Sales Assistant will call you shortly.</p>
          </div>
        ) : (
          <>
            <h3 className="text-2xl sm:text-[1.9rem]">Start Your <span className="whitespace-nowrap">30-Second</span> Challenge!</h3>
            <p className="mt-2 max-w-md text-mist">Enter your details below. Keep your phone nearby – your AI experience starts with a call.</p>
          </>
        )}
        <div className="mt-5">
          {!calling && <p className="text-sm font-semibold tabular-nums">{done === DETAILS.length ? "Ready when you are" : `${done} of ${DETAILS.length} details in`}</p>}
          {/* The roof fills in as the visitor completes the form */}
          <GableWave bars={BARS} base eave={0.12} lit={calling ? BARS : (done / DETAILS.length) * BARS} animate={calling || isSubmitting} className="mt-2 h-14 w-full text-[#3a4c6e] sm:h-16" />
        </div>
      </div>

      {!calling && (
        <form onSubmit={submit} noValidate method="post" className="px-6 py-8 sm:px-10 sm:py-9">
          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <Field name="fullName" label="Full Name" error={errors.fullName?.message}>
              <input {...props("fullName")} type="text" autoComplete="name" />
            </Field>
            <Field name="companyName" label="Roofing Company Name" error={errors.companyName?.message}>
              <input {...props("companyName")} type="text" autoComplete="organization" />
            </Field>
            <Field name="email" label="Business Email" error={errors.email?.message}>
              <input {...props("email")} type="email" inputMode="email" autoComplete="email" placeholder="name@company.com" />
            </Field>
            <Field name="phone" label="Phone Number (US Number)" error={errors.phone?.message}>
              <input
                {...props("phone")}
                onChange={(e) => {
                  // Format only while typing at the end, so editing mid-number doesn't move the cursor.
                  const { value, selectionStart } = e.target;
                  const deleting = value.length < (values.phone ?? "").length;
                  if (!deleting && selectionStart === value.length && !/[a-z]/i.test(value)) e.target.value = formatUsPhone(value);
                  return fields.phone.onChange(e);
                }}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(555) 555-5555"
              />
            </Field>
            <Field name="serviceArea" label="Business Location / Service Area" error={errors.serviceArea?.message}>
              <input {...props("serviceArea")} type="text" placeholder="City, state or region" />
            </Field>
            <Field name="services" label="What type of roofing services do you offer?" error={errors.services?.message}>
              <span className="relative block">
                <select {...props("services")} className="field appearance-none pr-11">
                  <option value="" disabled>Select a service</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <ChevronDown size={20} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-navy" aria-hidden="true" />
              </span>
            </Field>
          </div>

          <div className="mt-6">
            <label htmlFor="consent" className="flex items-start gap-3 text-sm text-ink">
              <input {...props("consent")} type="checkbox" className="mt-0.5 size-5 shrink-0 accent-navy" />
              <span>{CALL_CONSENT}</span>
            </label>
            <ErrorText name="consent" error={errors.consent?.message} />
          </div>

          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <noscript>
            <p className="mt-6 font-medium text-error">Please turn on JavaScript to request your call.</p>
          </noscript>
          <div role="alert">
            {failure && (
              <m.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mt-6 border-l-4 border-error bg-[#fdf1f0] px-4 py-3 font-medium text-ink">
                {failure}
              </m.p>
            )}
          </div>

          <button type="submit" disabled={!ready || isSubmitting} className="btn mt-7 w-full">
            {isSubmitting ? (
              <>
                <LoaderCircle size={20} className="animate-spin" aria-hidden="true" /> Requesting your call…
              </>
            ) : (
              <>
                CALL ME – LET&apos;S START THE CHALLENGE! <ArrowRight size={20} aria-hidden="true" />
              </>
            )}
          </button>
          <p className="mt-4 text-sm font-medium text-ink">Your AI Sales Assistant will call you after you submit your inquiry. Make sure your phone is nearby!</p>
        </form>
      )}
    </div>
  );
}

function Field({ name, label, error, children }: { name: LeadField; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="mb-1.5 text-[0.92rem] font-semibold text-navy">{label}</label>
      <div className="mt-auto">{children}</div>
      <ErrorText name={name} error={error} />
    </div>
  );
}

function ErrorText({ name, error }: { name: LeadField; error?: string }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <m.p id={`${name}-error`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden pt-1.5 text-sm font-medium text-error">
          {error}
        </m.p>
      )}
    </AnimatePresence>
  );
}
