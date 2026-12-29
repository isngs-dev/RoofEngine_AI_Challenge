import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { LogosWhite } from "./logo";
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
    <footer className="relative -mt-px bg-navy pt-10 pb-28 text-white">
      {/* The bottom padding keeps this text clear of the floating chat button (54px tall, 28px from the edge). */}
      <div className="wrap flex flex-col gap-7 items-start lg:flex-row lg:items-center lg:justify-between">
        <LogosWhite />
        <p className="max-w-xl font-display font-semibold lg:text-right">Roof Engine AI – Helping Roofing Businesses Turn More Inquiries Into Opportunities.</p>
      </div>
    </footer>
  );
}
