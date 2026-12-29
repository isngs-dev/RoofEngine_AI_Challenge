import { NextResponse } from "next/server";
import { z } from "zod";
import { initiateCall, saveLead, type Lead } from "@/lib/calling";
import { leadSchema, toUsE164, type ChallengeResponse } from "@/lib/lead";
import { allow, release } from "@/lib/rate-limit";

const MINUTE = 60_000;
const reply = (body: ChallengeResponse, status: number) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // Browsers always send Origin on a cross-site POST, so this stops other sites from triggering calls.
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply({ status: "rejected" }, 403);

  // Set by the hosting proxy. Without a proxy in front, clients can forge it.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(`ip:${ip}`, 10, 10 * MINUTE)) return reply({ status: "rate_limited" }, 429);

  const raw = await request.text();
  if (raw.length > 5_000) return reply({ status: "rejected" }, 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ status: "rejected" }, 400);
  }
  // Honeypot: people never see this field, bots fill it in.
  if (body && typeof body === "object" && "website" in body && body.website) return reply({ status: "rejected" }, 400);

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return reply({ status: "invalid", fieldErrors: z.flattenError(parsed.error).fieldErrors }, 422);

  const phone = toUsE164(parsed.data.phone)!;
  // One call per number per 10 minutes: stops double submits and using the form to pester someone.
  const phoneKey = `phone:${phone}`;
  if (!allow(phoneKey, 1, 10 * MINUTE)) return reply({ status: "already_requested" }, 409);

  const lead: Lead = { ...parsed.data, phone, submittedAt: new Date().toISOString() };
  const [leadSaved, call] = await Promise.all([saveLead(lead), initiateCall(lead)]);

  switch (call.status) {
    case "initiated":
      return reply({ status: "call_initiated" }, 200);
    case "invalid_phone":
      release(phoneKey);
      return reply({ status: "invalid", fieldErrors: { phone: ["That number doesn't look right. Please check it."] } }, 422);
    case "not_configured":
      release(phoneKey);
      console.warn("[challenge] CALL_PROVIDER_URL is not set: no call was placed.");
      return reply({ status: "not_configured", leadSaved }, 503);
    case "failed":
      release(phoneKey);
      console.error("[challenge] call failed:", call.reason);
      return reply({ status: "call_failed", leadSaved }, 502);
    case "unconfirmed":
      // Keep the number locked: the call may still arrive, and a retry could ring them twice.
      console.error("[challenge] call unconfirmed:", call.reason);
      return reply({ status: "call_unconfirmed", leadSaved }, 502);
  }
}
