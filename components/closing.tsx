import Image from "next/image";
import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { Logo } from "./logo";
import { Reveal } from "./motion";

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="pitch relative overflow-hidden bg-navy pt-28 text-white lg:pt-44">
      <Reveal className="wrap relative z-10 text-center">
        <h2 id="closing-title" className="mx-auto max-w-[16ch] text-[clamp(2.2rem,1.3rem+3.4vw,4.1rem)]">Your Next Sales Team Member Could Be AI.</h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-mist">Stop wondering whether AI can handle your roofing inquiries. Experience it yourself.</p>
        <a href={FORM_HREF} className="btn mt-9 w-full sm:w-auto sm:px-9 sm:text-lg">
          Take the 30-Second Challenge <span aria-hidden="true">→</span>
        </a>
      </Reveal>
      <GableWave bars={96} base eave={0.08} className="mt-12 h-40 w-full text-orange sm:h-56 lg:mt-6 lg:h-72" />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy pt-10 pb-12 text-white">
      <div className="wrap flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <Logo />
          <Image src="/isn-logo-white.webp" alt="iSN" width={246} height={95} unoptimized className="h-7 w-auto border-l border-white/25 pl-5" />
        </div>
        <p className="max-w-xl font-display font-semibold lg:text-right">Roof Engine AI – Helping Roofing Businesses Turn More Inquiries Into Opportunities.</p>
      </div>
    </footer>
  );
}
