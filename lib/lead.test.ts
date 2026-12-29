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

test("a call is only 'initiated' when the provider confirms it", async () => {
  assert.equal((await initiateCall(lead)).status, "not_configured");
  process.env.CALL_PROVIDER_URL = "https://provider.test/calls";
  const cases: [() => Promise<Response>, string][] = [
    [async () => Response.json({ callId: "abc" }), "initiated"],
    [async () => Response.json({ ok: true }), "unconfirmed"],
    [async () => new Response("ok"), "unconfirmed"],
    [async () => new Response("no", { status: 401 }), "failed"],
    [async () => { throw new TypeError("network"); }, "unconfirmed"],
  ];
  for (const [mock, expected] of cases) {
    globalThis.fetch = mock as typeof fetch;
    assert.equal((await initiateCall(lead)).status, expected);
  }
});

test("rate limit blocks, expires and releases", () => {
  assert.ok(allow("k", 1, 1000, 0));
  assert.equal(allow("k", 1, 1000, 500), false);
  assert.ok(allow("k", 1, 1000, 1500));
  release("k");
  assert.ok(allow("k", 1, 1000, 1501));
});
