import { ArrowRight } from "lucide-react";
import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { HeroPhone } from "./hero-phone";

/** The phone stands in a navy gable like a door in a house, with the voice waveform as the roofline. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="wrap grid items-center gap-x-16 lg:min-h-[min(44rem,calc(100svh-5.5rem))] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="relative z-10 pt-12 pb-10 sm:pt-16 lg:py-6">
          <h1 id="hero-title" className="text-[clamp(2.1rem,1.1rem+1.9vw,3.2rem)] font-extrabold text-wrap text-navy">
            <span className="block">
              Give Us <span className="hero-mark">30 Seconds.</span>
            </span> Experience Your&nbsp;AI Sales Assistant in&nbsp;Action.
          </h1>
          <p className="mt-6 max-w-[34rem] border-l-4 border-orange pl-4 font-display text-lg leading-snug font-bold text-navy sm:text-xl">
            What if every roofing inquiry received an instant response, even when you&apos;re busy or unavailable?
          </p>
          <p className="mt-5 max-w-[33rem] text-ink">
            Don&apos;t just take our word for it. Submit your details and let our AI Sales Assistant call you. Experience a real conversation and see how it could work for your roofing business.
          </p>
          <a href={FORM_HREF} className="btn mt-7 w-full sm:w-auto">
            CHALLENGE ACCEPTED&nbsp;– CALL ME NOW! <ArrowRight size={20} aria-hidden="true" />
          </a>
          <p className="mt-4 max-w-[30rem] text-sm font-semibold text-navy">No sales pitch. No complicated demo. Just a real conversation with AI.</p>
        </div>

        <div className="relative -mx-5 flex justify-center max-lg:pt-24 max-lg:pb-12 sm:-mx-9 lg:mx-0 lg:self-end hero-house">
          {/* House */}
          <div aria-hidden="true" className="absolute inset-0">
            <div className="absolute top-[7%] right-[17%] h-[20%] w-[7%] bg-navy" />
            <div className="absolute inset-0 bg-navy [clip-path:polygon(0_27%,50%_0,100%_27%,100%_100%,0_100%)]" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <path d="M0 31 50 4 100 31" fill="none" stroke="var(--color-orange)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <GableWave bars={64} eave={0.22} className="absolute inset-x-0 top-[34%] h-[40%] w-full text-[#3a4c6e]" />
          </div>
          <div className="relative">
            <Callout className="right-full top-[21%] mr-3 text-right" text="Instant response" />
            <Callout className="left-full top-[56%] ml-3" text="AI assistance" />
            <HeroPhone />
          </div>
        </div>
      </div>
    </section>
  );
}

function Callout({ text, className }: { text: string; className: string }) {
  return <p className={`absolute hidden w-[5.5rem] border-t-2 border-orange bg-navy pt-2 font-display text-[0.95rem] leading-tight font-bold text-white sm:block lg:hidden min-[76rem]:block ${className}`}>{text}</p>;
}
