"use client";

import { AnimatePresence, m, useInView } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { Reveal, useSteps } from "./motion";

export function Capabilities() {
  return (
    <section id="what-it-does" aria-labelledby="capabilities-title" className="pitch relative bg-navy pt-28 pb-24 text-white lg:pt-44 lg:pb-32">
      <div className="wrap">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-8">
            <h2 id="capabilities-title" className="title max-w-[21ch]">Now Imagine This Happening With Every Homeowner Who Contacts Your Business.</h2>
          </Reveal>
          <Reveal delay={0.08} className="mt-7 max-w-2xl space-y-4 lg:col-span-6 lg:col-start-7 lg:mt-10">
            <p className="font-display text-xl font-semibold text-orange">What you just experienced is more than an AI phone call.</p>
            <p className="text-lg text-mist">Imagine having an AI Sales Assistant ready to engage your potential customers, even when you&apos;re on a job site, attending meetings, or away from your phone.</p>
          </Reveal>
        </div>

        <AroundTheClock />
        <Understand />
        <KeepMoving />
        <FollowUp />
      </div>
    </section>
  );
}

function Copy({ n, title, children, className = "" }: { n: string; title: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <h3 className="text-[clamp(1.6rem,1.1rem+1.7vw,2.5rem)]">
        <span className="mb-3 block text-lg tracking-normal text-orange">{n} </span>
        {title}
      </h3>
      <p className="mt-4 max-w-md text-lg text-mist">{children}</p>
    </Reveal>
  );
}

/* 01: drag the hour; the light travels over the roof and the assistant's status never changes. */
function AroundTheClock() {
  const [hour, setHour] = useState(21);
  const p = hour / 23;
  const x = 60 + p * 1080;
  const y = 250 - (1 - Math.abs(p - 0.5) * 2) * 190;
  const dark = hour < 6 || hour >= 19;
  const time = `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;
  const you = hour >= 8 && hour < 16 ? "on a job site" : hour >= 16 && hour < 19 ? "attending a meeting" : "away from your phone";

  return (
    <div className="mt-20 border-t border-white/20 pt-12 lg:mt-28">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <Copy n="01" title="Respond Around the Clock">Engage with incoming homeowner inquiries 24/7 instead of making them wait for a callback.</Copy>
        <Reveal delay={0.1} className="lg:justify-self-end lg:text-right">
          <output htmlFor="hour" className="block font-display text-5xl font-extrabold tracking-tight tabular-nums lg:text-7xl">{time}</output>
          <p className="mt-2 text-mist">You: {you}</p>
          <p className="font-semibold text-orange">AI Sales Assistant: ready to respond</p>
        </Reveal>
      </div>
      <Reveal className="mt-8">
        <svg viewBox="0 0 1200 270" className="w-full" aria-hidden="true">
          <path d="M60 250 600 60 1140 250" fill="none" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <path d="M150 250 600 92 1050 250" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <g className="transition-[fill] duration-500" fill={dark ? "var(--color-orange)" : "#33456a"}>
            <path d="M560 160h36v36h-36zM604 160h36v36h-36zM560 204h36v36h-36zM604 204h36v36h-36z" />
          </g>
          <g className="transition-transform duration-300 ease-out" style={{ transform: `translate(${x}px, ${y}px)` }}>
            <circle r="26" fill={dark ? "#fff" : "var(--color-orange)"} className="transition-[fill] duration-500" />
            <circle r="23" cx="11" cy="-7" fill="var(--color-navy)" className="transition-opacity duration-500" opacity={dark ? 1 : 0} />
          </g>
        </svg>
        <label htmlFor="hour" className="mt-3 block text-sm text-mist">Drag to change the time of day</label>
        <input id="hour" type="range" min={0} max={23} value={hour} onChange={(e) => setHour(+e.target.value)} aria-valuetext={`${time}. You are ${you}. The AI Sales Assistant is ready to respond.`} className="range" />
      </Reveal>
    </div>
  );
}

/* 02: phrases in the homeowner's words become project details. */
const details = [
  { said: "leaking around the chimney", label: "Issue", value: "Leak at chimney" },
  { said: "asphalt shingles", label: "Material", value: "Asphalt shingle" },
  { said: "about fifteen years old", label: "Roof age", value: "About 15 years" },
  { said: "before the weekend", label: "Timing", value: "Before the weekend" },
];
const between = ["Hi, our roof is ", ". It's ", ", ", ". Could someone take a look ", "?"];

function Understand() {
  const { ref, step, pick } = useSteps(details.length, 900);
  const [focus, setFocus] = useState<number | null>(null);
  const got = (i: number) => i < step;

  return (
    <div className="mt-24 grid gap-10 lg:mt-36 lg:grid-cols-12 lg:items-center">
      <div ref={ref} className="order-2 lg:order-1 lg:col-span-7">
        <Reveal className="bg-white text-ink">
          <p className="p-6 font-display text-[1.35rem] leading-relaxed font-semibold text-navy sm:p-9 sm:text-[1.7rem]">
            {details.map((d, i) => (
              <span key={d.label}>
                {between[i]}
                <span
                  onMouseEnter={() => { pick(details.length); setFocus(i); }}
                  onMouseLeave={() => setFocus(null)}
                  className={`bg-no-repeat transition-[background-size] duration-700 ease-out ${focus !== null && focus !== i ? "opacity-40" : ""}`}
                  style={{ backgroundImage: "linear-gradient(#f9d5bf,#f9d5bf)", backgroundPosition: "0 85%", backgroundSize: got(i) ? "100% 55%" : "0% 55%" }}
                >
                  {d.said}
                </span>
              </span>
            ))}
            {between.at(-1)}
          </p>
          <dl className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
            {details.map((d, i) => (
              <div
                key={d.label}
                onMouseEnter={() => { pick(details.length); setFocus(i); }}
                onMouseLeave={() => setFocus(null)}
                className={`border-line p-5 transition-colors not-first:border-l max-sm:[&:nth-child(3)]:border-l-0 max-sm:nth-[n+3]:border-t ${focus === i ? "bg-orange" : ""}`}
              >
                <dt className={`text-sm ${focus === i ? "text-navy" : "text-quiet"}`}>{d.label}</dt>
                <dd className={`mt-1 font-semibold text-navy transition duration-500 ${got(i) ? "" : "translate-y-1 opacity-0"}`}>{d.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <p className="mt-3 text-sm text-mist">Example inquiry</p>
      </div>
      <Copy n="02" title="Understand Customer Needs" className="order-1 lg:order-2 lg:col-span-4 lg:col-start-9">Have conversations, answer initial questions, and gather important details about roofing projects.</Copy>
    </div>
  );
}

/* 03: choose what the homeowner says; the conversation still finds a next step. */
const replies = [
  { says: "Can someone take a look?", ai: "Yes. What day works best for an inspection?", next: "Choosing an inspection day" },
  { says: "I'm not sure it's the roof.", ai: "An inspection would help answer that. Would you like to set one up?", next: "Offering an inspection" },
  { says: "I need to think about it.", ai: "Of course. When would be a good time to follow up?", next: "Agreeing on a follow-up" },
];

function KeepMoving() {
  const [i, setI] = useState(0);
  const r = replies[i];
  return (
    <div className="mt-24 grid gap-10 border-t border-white/20 pt-14 lg:mt-36 lg:grid-cols-12 lg:pt-20">
      <Copy n="03" title="Keep the Conversation Moving" className="lg:col-span-5">Help potential customers take the next step instead of letting inquiries go cold.</Copy>
      <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
        <p id="reply-hint" className="text-sm text-mist">Pick what the homeowner says</p>
        <div role="group" aria-labelledby="reply-hint" className="mt-3 border-t border-white/20">
          {replies.map((o, n) => (
            <button
              key={o.says}
              type="button"
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={`flex w-full items-center gap-4 border-b border-white/20 py-4 text-left font-display text-lg font-bold transition-[color,padding] duration-300 hover:pl-2 sm:text-xl ${n === i ? "text-white" : "text-mist"}`}
            >
              <span className={`h-0.5 bg-orange transition-[width] duration-300 ${n === i ? "w-8" : "w-0"}`} />
              &ldquo;{o.says}&rdquo;
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-7 min-h-40">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.4 }}>
              <p className="rounded-xl rounded-bl-sm bg-orange px-5 py-4 text-lg font-semibold text-navy">
                <span className="sr-only">AI Sales Assistant: </span>
                {r.ai}
              </p>
              <p className="mt-4 text-mist">
                Next step: <span className="font-semibold text-white">{r.next}</span>
              </p>
            </m.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  );
}

/* 04: touchpoints climb the slope toward the ridge. */
const climb = ["Conversation", "Follow-up", "Homeowner engaged", "Opportunity moving"];

function FollowUp() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div className="mt-20 border-t border-white/20 pt-14 lg:mt-28 lg:pt-20">
      <div className="relative">
        <Copy n="04" title="Support Your Follow-Up Process" className="lg:w-5/12">Work alongside automated follow-ups to keep homeowners engaged and opportunities moving.</Copy>
        <div ref={ref} className="relative mt-10 h-80 sm:h-72 lg:-mt-32 lg:h-[23rem]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M0 90 100 12" stroke="#fff" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <m.div
            aria-hidden="true"
            className="absolute inset-0"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={seen ? { clipPath: "inset(0 0% 0 0)" } : {}}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
              <path d="M0 90 100 12" stroke="var(--color-orange)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
            </svg>
          </m.div>
          <ol>
            {climb.map((c, i) => {
              const px = [3, 32, 61, 90][i];
              return (
                <m.li
                  data-reveal
                  key={c}
                  className="absolute"
                  style={{ left: `${px}%`, top: `${90 - px * 0.78}%` }}
                  initial={{ opacity: 0 }}
                  animate={seen ? { opacity: 1 } : {}}
                  transition={{ delay: 0.15 + i * 0.5, duration: 0.4 }}
                >
                  <span className="absolute -top-2 -left-2 size-4 rotate-45 border-2 border-navy bg-white" />
                  <span className={`absolute w-24 font-display text-sm leading-tight font-bold sm:w-40 sm:text-lg ${i === 3 ? "right-0 bottom-4 text-right" : "top-5 -left-1"}`}>{c}</span>
                </m.li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
