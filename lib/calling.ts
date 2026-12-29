import type { LeadInput } from "./lead.ts";

/** A validated lead. `phone` is in +1XXXXXXXXXX format. */
export type Lead = LeadInput & { submittedAt: string };

export type CallResult =
  | { status: "initiated" }
  /** The number has the right shape but is not in use (for example an unused area code). */
  | { status: "invalid_phone" }
  | { status: "not_configured" }
  | { status: "failed"; reason: string }
  /** The provider may or may not have placed the call (timeout, dropped connection). */
  | { status: "unconfirmed"; reason: string };

const TIMEOUT_MS = 10_000;

const post = (url: string, token: string | undefined, body: unknown) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });

/**
 * Starts Rebecca's call: sends the form to Roof Engine's lead intake (CALL_PROVIDER_URL is its private form link).
 * "accepted" means the lead and consent are saved and the call is lined up; it normally rings within seconds.
 */
export async function initiateCall(lead: Lead): Promise<CallResult> {
  const url = process.env.CALL_PROVIDER_URL;
  if (!url) return { status: "not_configured" };

  let res: Response;
  try {
    res = await post(url, undefined, {
      submission_id: crypto.randomUUID(), // without it, the same details sent again are ignored as a repeat
      form: "30-Second Challenge",
      name: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      Company: lead.companyName,
      // Not "service": Rebecca treats any answer with that word in its name as the work the person wants done.
      "Area they cover": lead.serviceArea,
      "Roofing work they offer": lead.services,
      call_consent: lead.consent ? "yes" : "no",
    });
  } catch (error) {
    return { status: "unconfirmed", reason: String(error) };
  }
  const data = (await res.json().catch(() => null)) as { status?: string; error_code?: string } | null;
  if (data?.error_code === "PHONE_INVALID") return { status: "invalid_phone" };
  if (!res.ok) return { status: "failed", reason: `intake answered ${res.status}` };
  if (data?.status === "accepted") return { status: "initiated" };
  if (data?.status === "rejected") return { status: "failed", reason: "intake rejected the lead" };
  return { status: "unconfirmed", reason: "intake answered 2xx without accepting the lead" };
}

/** Sends the lead to your CRM or automation webhook. True only when the receiver accepted it. */
export async function saveLead(lead: Lead): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await post(url, process.env.LEAD_WEBHOOK_SECRET, lead);
    if (!res.ok) console.error(`[challenge] lead webhook answered ${res.status}`);
    return res.ok;
  } catch (error) {
    console.error("[challenge] lead webhook failed:", error);
    return false;
  }
}
