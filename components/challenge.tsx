"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check, Phone } from "lucide-react";
import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { Reveal, useSteps } from "./motion";

const stages = [
  { short: "Submit", title: "You submit your inquiry", text: "Six quick details, including the number we should call.", Scene: SubmitScene },
  { short: "Ring", title: "AI initiates the call", text: "Our AI Sales Assistant calls you. Keep your phone nearby.", Scene: RingScene },
  { short: "Talk", title: "You have a real conversation", text: "Tell it about your roofing needs and ask it questions.", Scene: TalkScene },
  { short: "Experience", title: "You experience AI assistance", text: "Hear for yourself what an AI Sales Assistant on your team could look like.", Scene: ExperienceScene },
];

export function Challenge() {
  const { ref, step, pick } = useSteps(stages.length - 1, 2600);
  const { title, text, Scene } = stages[step];

  return (
    <section id="the-challenge" aria-labelledby="challenge-title" className="bg-warm pt-20 pb-28 lg:pt-28 lg:pb-44">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <h2 id="challenge-title" className="title text-navy">
              Think AI Can Handle Your Next Customer Conversation? <span className="mt-2 block text-muted">Let&apos;s put it to the test!</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-xl space-y-4 lg:pt-1">
            <p className="font-display text-lg font-semibold text-ink">Submit your inquiry, and our AI Sales Assistant will call you immediately.</p>
            <p className="text-quiet">Tell it about your roofing needs, ask questions, and experience how it responds, understands your requirements, and keeps the conversation moving.</p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-12 lg:mt-16">
          <Tape step={step} pick={pick} />
          <div className="grid overflow-hidden rounded-b-md border border-t-0 border-line bg-white lg:grid-cols-[1fr_1.5fr]">
            <div className="flex flex-col p-6 sm:p-10">
              <div className="min-h-32 lg:min-h-44">
                <h3 className="text-2xl text-navy lg:text-[1.75rem]">{title}</h3>
                <p className="mt-3 max-w-sm text-quiet">{text}</p>
              </div>
              <p className="border-t max-lg:mt-4 lg:mt-auto border-line pt-4 text-sm text-quiet">This is an illustration. Your real call starts only after you submit the form.</p>
            </div>
            <div className="relative min-h-[21rem] overflow-hidden bg-navy sm:min-h-[23rem]" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={step}
                  className="absolute inset-0 grid place-items-center p-6"
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.45 }}
                >
                  <Scene />
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <p className="max-w-2xl font-display text-lg font-semibold text-ink">In just one conversation, you&apos;ll discover what having an AI Sales Assistant on your team could look like.</p>
          <a href={FORM_HREF} className="btn w-full shrink-0 sm:w-auto">
            I&apos;m Ready. Call Me! <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** A roofer's tape measure, pulled out one stage at a time. */
function Tape({ step, pick }: { step: number; pick: (i: number) => void }) {
  return (
    <div className="relative overflow-hidden rounded-t-md border border-line bg-white">
      <m.div className="absolute inset-0 origin-left bg-orange" initial={false} animate={{ scaleX: (step + 1) / stages.length }} transition={{ duration: 0.8 }} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2.5 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_1px,transparent_1px_calc(100%/40))]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-5 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_1px,transparent_1px_calc(100%/8))]" />
      <ol className="relative grid grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.short} className="border-l-2 border-navy first:border-l-0">
            <button
              type="button"
              onClick={() => pick(i)}
              aria-current={i === step ? "step" : undefined}
              className="block w-full px-1.5 pt-3.5 pb-8 text-left font-display text-[0.7rem] min-[23rem]:text-[0.8rem] font-bold text-navy transition-[padding] -outline-offset-4 hover:pl-3.5 sm:px-5 sm:text-lg sm:hover:pl-7"
            >
              {s.short}
              <span className="sr-only">: {s.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const late = (delay: number) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.4 } });

function SubmitScene() {
  return (
    <div className="w-full max-w-sm rounded-md bg-white p-5">
      {["Full Name", "Roofing Company Name", "Phone Number"].map((label, i) => (
        <div key={label} className="mb-3.5">
          <p className="text-xs font-semibold text-navy">{label}</p>
          <div className="mt-1.5 h-9 rounded border border-line p-3">
            <m.div className="h-full origin-left bg-mist" style={{ width: ["52%", "70%", "44%"][i] }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.35 + i * 0.35, duration: 0.45 }} />
          </div>
        </div>
      ))}
      <m.div {...late(1.5)} className="grid h-11 place-items-center rounded bg-orange font-display text-sm font-extrabold text-navy">Call me</m.div>
    </div>
  );
}

function RingScene() {
  return (
    <div className="relative grid place-items-center text-center">
      {[0, 0.7, 1.4].map((d) => (
        <span key={d} className="ring absolute top-0 size-28 rounded-full border-2 border-orange" style={{ animationDelay: `${d}s` }} />
      ))}
      <span className="relative grid size-28 place-items-center rounded-full bg-orange text-navy">
        <Phone size={42} />
      </span>
      <p className="mt-12 font-display text-2xl font-bold text-white">AI Sales Assistant</p>
      <p className="text-mist">Calling the number you entered</p>
    </div>
  );
}

function TalkScene() {
  return (
    <div className="grid w-full max-w-lg gap-5">
      {[
        { who: "You", text: "I need a quote for a roof replacement.", tone: "text-white", lit: 0 },
        { who: "AI", text: "Happy to help. Can you tell me about the property?", tone: "text-orange", lit: 40 },
        { who: "You", text: "It's a two-story home with asphalt shingles.", tone: "text-white", lit: 0 },
      ].map((r, i) => (
        <m.div key={r.text} {...late(0.2 + i * 0.5)} className="grid grid-cols-[2.5rem_1fr] items-center gap-3">
          <span className={`font-display font-bold ${r.tone}`}>{r.who}</span>
          <div>
            <GableWave bars={40} ridge={[0.3, 0.6, 0.4][i]} lit={r.lit} className="h-9 w-full text-[#6d7f9f]" />
            <p className="mt-1.5 text-sm text-white">{r.text}</p>
          </div>
        </m.div>
      ))}
    </div>
  );
}

function ExperienceScene() {
  return (
    <div className="w-full max-w-md">
      <GableWave bars={44} lit={44} base className="h-28 w-full" />
      <ul className="mt-1 border-t-2 border-white">
        {["Responds", "Understands your requirements", "Keeps the conversation moving"].map((t, i) => (
          <m.li key={t} {...late(0.3 + i * 0.3)} className="flex items-center justify-between border-b border-white/20 py-3 font-display text-lg font-bold text-white">
            {t} <Check size={20} className="text-orange" />
          </m.li>
        ))}
      </ul>
    </div>
  );
}
