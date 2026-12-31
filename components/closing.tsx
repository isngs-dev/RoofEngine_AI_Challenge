import { FORM_HREF } from "@/lib/site";
import { AssistantPanel } from "./assistant-panel";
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
      <div className="mt-14 px-2 pb-10 sm:px-9 lg:mt-16 lg:pb-14">
        <AssistantPanel />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t-4 border-orange bg-[#0a1324] pt-10 pb-28 text-white">
      {/* The bottom padding keeps this text clear of the floating chat button (54px tall, 28px from the edge). */}
      <div className="wrap flex flex-col gap-7 items-start lg:flex-row lg:items-center lg:justify-between">
        <LogosWhite />
        <p className="font-display font-semibold lg:whitespace-nowrap">iSN&apos;s Roof Engine – Helping Roofing Businesses Turn More Inquiries Into Opportunities.</p>
      </div>
    </footer>
  );
}
