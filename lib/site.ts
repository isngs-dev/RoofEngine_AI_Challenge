const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "iSN's Roof Engine",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/+$/, ""),
  title: "Roofing AI Sales Assistant | Take the 30-Second Challenge",
  description:
    "Experience the AI Sales Assistant for roofing contractors from iSN's Roof Engine. Submit your details and receive an AI-powered call to see how it handles customer inquiries.",
};

/** The lead form. Every CTA on the page points here. */
export const FORM_HREF = "#start-challenge";
