const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Roof Engine AI",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/+$/, ""),
  title: "Roofing AI Sales Assistant | Take the 30-Second Challenge",
  description:
    "Experience Roof Engine AI's Sales Assistant for roofing contractors. Submit your details and receive an AI-powered call to see how it handles customer inquiries.",
};

/** The lead form. Every CTA on the page points here. */
export const FORM_HREF = "#start-challenge";
