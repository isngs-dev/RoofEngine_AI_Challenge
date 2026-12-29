import type { LeadInput } from "./lead.ts";

/** A validated lead. `phone` is in +1XXXXXXXXXX format. */
export type Lead = LeadInput & { submittedAt: string };

export type CallResult =
  | { status: "initiated"; callId: string }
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
 * INTEGRATION POINT: starts the outbound AI call.
 *
 * Default contract: POST { to, lead } to CALL_PROVIDER_URL; the provider answers 2xx with { "callId": "..." }.
 * If your provider's API differs, change the request body and the callId lookup here. Nothing else in the app
 * knows which provider is used. Report "initiated" only when the provider has confirmed the call.
 */
export async function initiateCall(lead: Lead): Promise<CallResult> {
  const url = process.env.CALL_PROVIDER_URL;
  if (!url) return { status: "not_configured" };

  let res: Response;
  try {
    res = await post(url, process.env.CALL_PROVIDER_API_KEY, { to: lead.phone, lead });
  } catch (error) {
    return { status: "unconfirmed", reason: String(error) };
  }
  if (!res.ok) return { status: "failed", reason: `provider answered ${res.status}` };

  const data: unknown = await res.json().catch(() => null);
  const callId = data && typeof data === "object" && "callId" in data ? data.callId : null;
  return typeof callId === "string" && callId
    ? { status: "initiated", callId }
    : { status: "unconfirmed", reason: "provider answered 2xx without a callId" };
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
