import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Closing, Footer } from "@/components/closing";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { site } from "@/lib/site";

// Still server-rendered for SEO; the JavaScript is split out of the first load.
const Challenge = dynamic(() => import("@/components/challenge").then((c) => c.Challenge));
const Capabilities = dynamic(() => import("@/components/capabilities").then((c) => c.Capabilities));
const Workflow = dynamic(() => import("@/components/workflow").then((c) => c.Workflow));

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: "/", title: site.title, description: site.description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/`, logo: `${site.url}/roof-engine-mark.svg`, description: "AI Sales Assistant and roofing marketing automation for roofing contractors in the United States." },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/`, description: site.description, inLanguage: "en-US", publisher: { "@id": `${site.url}/#organization` } },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main">
        <Hero />
        <Challenge />
        <Capabilities />
        <Workflow />
        <Experience />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
