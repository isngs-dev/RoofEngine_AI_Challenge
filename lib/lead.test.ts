import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { initiateCall, type Lead } from "./calling.ts";
import { formatUsPhone, leadSchema, toUsE164 } from "./lead.ts";
import { allow, release } from "./rate-limit.ts";

const valid = {
  fullName: "Test Contractor",
  companyName: "Test Roofing",
  email: "test@example.com",
  phone: "(512) 555-0134",
  serviceArea: "Austin, TX",
  services: "Roof Repair",
  consent: true,
} as const;
const lead: Lead = { ...valid, phone: "+15125550134", submittedAt: "2026-01-01T00:00:00.000Z" };
const realFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = realFetch;
  delete process.env.CALL_PROVIDER_URL;
});

test("accepts US numbers in common formats", () => {
  for (const n of ["5125550134", "(512) 555-0134", "+1 512-555-0134", "1.512.555.0134"]) assert.equal(toUsE164(n), "+15125550134");
});

test("rejects numbers that are not callable US numbers", () => {
  for (const n of ["", "512555013", "51255501345", "1125550134", "5121550134", "9115550134", "5129110134", "+44 20 7946 0958", "416 555 0134", "876 555 0134", "900 555 0134", "512555013x4"])
    assert.equal(toUsE164(n), null, n);
});

test("formats while typing", () => {
  assert.deepEqual(["512", "51255", "5125550134", "+15125550134", "51255501349"].map(formatUsPhone), ["512", "(512) 55", "(512) 555-0134", "(512) 555-0134", "(512) 555-0134"]);
});

test("schema accepts a full lead and rejects bad fields", () => {
  assert.ok(leadSchema.safeParse(valid).success);
  for (const bad of [{ fullName: " " }, { email: "nope@" }, { phone: "123" }, { services: "Gutters" }, { serviceArea: "" }])
    assert.equal(leadSchema.safeParse({ ...valid, ...bad }).success, false, JSON.stringify(bad));
});

test("no call without a ticked consent box", () => {
  for (const consent of [false, undefined, "yes"]) assert.equal(leadSchema.safeParse({ ...valid, consent }).success, false);
});

test("a call is only 'initiated' when Rebecca's system accepts it", async () => {
  assert.equal((await initiateCall(lead)).status, "not_configured");
  process.env.CALL_PROVIDER_URL = "https://provider.test/forms/token";
  const cases: [() => Promise<Response>, string][] = [
    [async () => Response.json({ status: "accepted" }), "initiated"],
    [async () => Response.json({ status: "rejected" }), "failed"],
    [async () => Response.json({ ok: true }), "unconfirmed"],
    [async () => new Response("ok"), "unconfirmed"],
    [async () => Response.json({ error_code: "PHONE_INVALID" }, { status: 422 }), "invalid_phone"],
    [async () => Response.json({ error_code: "FORM_FIELDS_REQUIRED" }, { status: 422 }), "failed"],
    [async () => new Response("no", { status: 404 }), "failed"],
    [async () => { throw new TypeError("network"); }, "unconfirmed"],
  ];
  for (const [mock, expected] of cases) {
    globalThis.fetch = mock as typeof fetch;
    assert.equal((await initiateCall(lead)).status, expected);
  }
});

test("sends the fields Rebecca's system reads, with a new id each time", async () => {
  process.env.CALL_PROVIDER_URL = "https://provider.test/forms/token";
  const sent: Record<string, string>[] = [];
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    sent.push(JSON.parse(String(init.body)));
    return Response.json({ status: "accepted" });
  }) as typeof fetch;
  await initiateCall(lead);
  await initiateCall(lead);
  const { submission_id, ...fields } = sent[0];
  assert.deepEqual(fields, {
    form: "30-Second Challenge",
    name: "Test Contractor",
    email: "test@example.com",
    phone: "+15125550134",
    Company: "Test Roofing",
    "Area they cover": "Austin, TX",
    "Roofing work they offer": "Roof Repair",
    call_consent: "yes",
  });
  assert.ok(submission_id && submission_id !== sent[1].submission_id);
});

test("rate limit blocks, expires and releases", () => {
  assert.ok(allow("k", 1, 1000, 0));
  assert.equal(allow("k", 1, 1000, 500), false);
  assert.ok(allow("k", 1, 1000, 1500));
  release("k");
  assert.ok(allow("k", 1, 1000, 1501));
});
