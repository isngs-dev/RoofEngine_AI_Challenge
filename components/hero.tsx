import { ArrowRight } from "lucide-react";
import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { HeroPhone } from "./hero-phone";

/** The phone stands in a navy gable like a door in a house, with the voice waveform as the roofline. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="wrap grid items-center gap-x-10 lg:min-h-[46rem] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]">
        <div className="relative z-10 pt-12 pb-10 sm:pt-16 lg:py-20">
          <h1 id="hero-title" className="text-[clamp(2.15rem,1rem+2.7vw,3.5rem)] text-wrap text-navy">
            <span className="block">Give Us 30 Seconds.</span> Experience Your&nbsp;AI Sales Assistant in&nbsp;Action.
          </h1>
          <p className="mt-6 max-w-[34rem] font-display text-xl leading-snug font-semibold text-ink sm:text-[1.35rem]">
            What if every roofing inquiry received an instant response, even when you&apos;re busy or unavailable?
          </p>
          <p className="mt-4 max-w-[33rem] text-quiet">
            Don&apos;t just take our word for it. Submit your details and let our AI Sales Assistant call you. Experience a real conversation and see how it could work for your roofing business.
          </p>
          <a href={FORM_HREF} className="btn mt-8 w-full sm:w-auto">
            CHALLENGE ACCEPTED&nbsp;– CALL ME NOW! <ArrowRight size={20} aria-hidden="true" />
          </a>
          <p className="mt-4 max-w-[30rem] text-sm text-quiet">No sales pitch. No complicated demo. Just a real conversation with AI.</p>
        </div>

        <div className="relative -mx-5 flex justify-center pt-24 pb-12 sm:-mx-9 lg:mx-0 lg:self-end lg:pt-28 lg:pb-14">
          {/* House */}
          <div aria-hidden="true" className="absolute inset-0 lg:right-[calc((100vw-min(100vw,80rem))/-2-2.25rem)] lg:-left-8">
            <div className="absolute top-[7%] right-[17%] h-[20%] w-[7%] bg-navy" />
            <div className="absolute inset-0 bg-navy [clip-path:polygon(0_27%,50%_0,100%_27%,100%_100%,0_100%)]" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <path d="M0 31 50 4 100 31" fill="none" stroke="var(--color-orange)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <GableWave bars={64} eave={0.22} className="absolute inset-x-0 top-[34%] h-[40%] w-full text-[#3a4c6e]" />
          </div>
          <div className="relative lg:left-[calc(((100vw-min(100vw,80rem))/2+2.25rem-2rem)/2)]">
            <Callout className="right-full top-[21%] mr-4 text-right" text="Instant response" />
            <Callout className="left-full top-[74%] ml-4" text="AI assistance" />
            <HeroPhone />
          </div>
        </div>
      </div>
    </section>
  );
}

function Callout({ text, className }: { text: string; className: string }) {
  return <p className={`absolute hidden w-24 border-t-2 border-orange bg-navy pt-2 font-display text-[0.95rem] leading-tight font-bold text-white sm:block lg:hidden xl:block ${className}`}>{text}</p>;
}
