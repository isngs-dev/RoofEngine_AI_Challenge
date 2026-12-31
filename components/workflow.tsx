"use client";

import { AnimatePresence, m } from "framer-motion";
import { Reveal, useSteps } from "./motion";
import { art } from "./stage-art";

const stages = [
  { title: "Google & Meta Advertising", text: "Attract homeowners actively looking for roofing services." },
  { title: "Dedicated Landing Pages", text: "Turn advertising traffic into homeowner inquiries." },
  { title: "AI Sales Assistant", text: "Engage incoming prospects and capture important project details." },
  { title: "Automated Follow-Ups", text: "Keep potential customers connected with your business." },
  { title: "Appointment Scheduling", text: "Help interested homeowners move towards booking an inspection." },
  { title: "CRM & Integrations", text: "Keep your inquiries, conversations, and customer information organized." },
];
const AI = 2; // Its picture is drawn in white, straight onto the navy

export function Workflow() {
  const { ref, step, pick } = useSteps(stages.length - 1, 2600);

  return (
    <section id="growth-system" aria-labelledby="workflow-title" className="bg-white py-20 lg:py-28">
      <div className="wrap">
        <div className="lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            <h2 id="workflow-title" className="title text-navy">More Than an AI Assistant. Your Complete Roofing Growth System.</h2>
          </Reveal>
          <Reveal delay={0.08} className="mt-6 max-w-lg space-y-3 lg:mt-0">
            <p className="font-display text-lg font-semibold text-ink">Your AI Sales Assistant is just one part of iSN&apos;s Roof Engine.</p>
            <p className="text-quiet">iSN&apos;s Roof Engine brings the essential elements of your roofing marketing and sales process together.</p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-12 lg:mt-16">
          <Tape step={step} pick={pick} />
          <div className="grid overflow-hidden rounded-b-md border border-t-0 border-line bg-white lg:grid-cols-[1fr_1.5fr]">
            {/* All six stay in the page, stacked, so the panel never changes height and search engines see every stage */}
            <div className="grid p-6 sm:p-10">
              {stages.map((s, i) => (
                <div key={s.title} className={`[grid-area:1/1] ${i === step ? "" : "invisible"}`}>
                  <p className="font-display text-sm font-bold text-quiet">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl text-navy lg:text-[1.75rem]">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-quiet">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="relative min-h-[21rem] overflow-hidden bg-navy sm:min-h-[23rem]" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={step}
                  className="absolute inset-0 grid place-items-center"
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.45 }}
                >
                  <div className={`h-44 w-48 overflow-hidden rounded-md border border-white/30 text-[0.7rem] leading-tight text-navy [zoom:1.2] sm:[zoom:1.65] ${step === AI ? "" : "bg-white"}`}>{art[step]}</div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <Reveal className="mt-14 border-t-2 border-navy pt-6 lg:mt-20 lg:ml-auto lg:w-7/12">
          <p className="font-display text-xl leading-snug font-bold text-navy sm:text-2xl">Everything works together to help your roofing business move from generating inquiries to creating more inspection opportunities.</p>
        </Reveal>
      </div>
    </section>
  );
}

/** A roofer's tape measure, pulled out one stage at a time. */
function Tape({ step, pick }: { step: number; pick: (i: number) => void }) {
  return (
    <div className="relative overflow-hidden rounded-t-md border border-line bg-white">
      <m.div className="absolute inset-0 origin-left bg-orange" initial={false} animate={{ scaleX: (step + 1) / stages.length }} transition={{ duration: 0.8 }} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2.5 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_1px,transparent_1px_calc(100%/60))]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-5 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_1px,transparent_1px_calc(100%/12))]" />
      <ol className="relative grid grid-cols-6">
        {stages.map((s, i) => (
          <li key={s.title} className="border-l-2 border-navy first:border-l-0">
            <button
              type="button"
              onClick={() => pick(i)}
              aria-current={i === step ? "step" : undefined}
              className="flex size-full px-2.5 pt-3.5 pb-8 text-left font-display text-sm leading-snug font-bold text-navy transition-[padding] -outline-offset-4 hover:pl-3.5 sm:px-4 sm:hover:pl-5 xl:text-base xl:leading-snug"
            >
              {/* Phones and tablets only have room for the number */}
              <span className="lg:hidden" aria-hidden="true">0{i + 1}</span>
              <span className="text-balance max-lg:sr-only">{s.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
