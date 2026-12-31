# iSN's Roof Engine: The 30-Second Challenge

Landing page that invites roofing contractors to get a call from an AI Sales Assistant.
Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod. Needs Node 22.18 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm test           # validation, call result and rate limit checks
npm run lint
npm run build && npm start
```

## Before launch

Copy `.env.example` to `.env.local` (or set these on your host):

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap, robots.txt, social cards. Set it **before** building. |
| `CALL_PROVIDER_URL` | Placing the AI call. Private: treat it like a password. |
| `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | Optional. Sends every valid lead to your CRM, so it is kept even if the call fails. |

Also required, outside this code:

- **Legal review of the consent line under the form** (`components/lead-form.tsx`). US rules (TCPA) cover automated calls that use an AI voice.
- A privacy policy page, linked from the form and footer. None was supplied.

## Connecting the calling system

The form calls through Rebecca, Roof Engine's AI assistant. `lib/calling.ts` posts it to Roof Engine's lead intake
(`CALL_PROVIDER_URL`, the private form link from the admin console under Outreach > Lead intake). `{ "status": "accepted" }`
means the lead and consent are saved and the call is lined up; it normally rings within seconds. Someone she contacted in the
last hour is called later instead.

The words beside the consent box (`CALL_CONSENT` in `lib/lead.ts`) must stay identical to the call wording saved on that same
admin page. Change both together.

What the visitor sees, by result of `POST /api/challenge`:

| Result | HTTP | Visitor sees |
| --- | --- | --- |
| `call_initiated` | 200 | "Your challenge is about to begin!" (the only success screen) |
| `not_configured` | 503 | Calling isn't switched on, no call was placed |
| `call_failed` | 502 | The call couldn't be started, try again |
| `call_unconfirmed` | 502 | Couldn't confirm the call (timeout, or an unclear answer) |
| `already_requested` | 409 | This number was requested in the last 10 minutes |
| `rate_limited` | 429 | Too many attempts from this connection |
| `invalid` | 422 | Errors beside the fields |

## Abuse protection

Every submission can trigger a paid phone call, so the route allows one call per number and ten attempts per IP address every 10 minutes, rejects other sites, non-US, toll-free and premium numbers, and has a honeypot field.
The limits live in memory (`lib/rate-limit.ts`), so they are per server instance. On serverless hosting or with several instances, back them with Redis or your host's firewall. The IP comes from `x-forwarded-for`, which must be set by a trusted proxy.

## Where things are

- `app/` page, metadata, sitemap, robots, social image, API route
- `components/` one file per section; `gable-wave.tsx` is the roof-shaped waveform used throughout
- `lib/lead.ts` form schema shared by browser and server
- `docs/CHALLENGE.docx` source copy
