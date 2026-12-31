"use client";

import { m } from "framer-motion";
import { useRef } from "react";
import { Reveal, useLoop } from "./motion";

const items = [
  { title: "Respond Around the Clock", text: "Engage with incoming homeowner inquiries 24/7 instead of making them wait for a callback.", Scene: Clock },
  { title: "Understand Customer Needs", text: "Have conversations, answer initial questions, and gather important details about roofing projects.", Scene: Understand },
  { title: "Keep the Conversation Moving", text: "Help potential customers take the next step instead of letting inquiries go cold.", Scene: NextStep },
  { title: "Support Your Follow-Up Process", text: "Work alongside automated follow-ups to keep homeowners engaged and opportunities moving.", Scene: FollowUp },
];
const BEATS = 5; // Each scene plays in five beats, then the next one starts.
const BEAT_MS = 1200;

/** Four benefits, one screen that plays them in turn. Loops by itself while visible; clicking a benefit plays it, then the loop carries on. */
export function Capabilities() {
  const stage = useRef<HTMLDivElement>(null);
  const { ref, tick, jump, still } = useLoop<HTMLDivElement>(items.length * BEATS, BEAT_MS);
  const active = Math.floor(tick / BEATS);
  const beat = still ? BEATS - 1 : tick % BEATS;
  const { Scene } = items[active];
  const play = (i: number) => {
    jump(i * BEATS);
    stage.current?.scrollIntoView({ block: "nearest" }); // On phones the screen may have scrolled out of view
  };

  return (
    <section id="what-it-does" aria-labelledby="capabilities-title" className="bg-navy py-16 text-white lg:py-20">
      <div className="wrap">
        <Reveal className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <h2 id="capabilities-title" className="text-[clamp(1.75rem,1.2rem+1.7vw,2.5rem)]">Now Imagine This Happening With Every Homeowner Who Contacts Your Business.</h2>
          <div className="space-y-2">
            <p className="font-display text-lg font-semibold text-orange">What you just experienced is more than an AI phone call.</p>
            <p className="text-mist">Imagine having an AI Sales Assistant ready to engage your potential customers, even when you&apos;re on a job site, attending meetings, or away from your phone.</p>
          </div>
        </Reveal>

        <div ref={ref} className="mt-9 grid gap-8 lg:mt-10 lg:grid-cols-[1fr_1.25fr] lg:items-stretch lg:gap-14">
          <ol className="flex flex-col justify-between gap-5 max-lg:order-2">
            {items.map((item, i) => (
              <li key={item.title} className="group relative pl-5">
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-white/15">
                  <span
                    className="block size-full origin-top bg-orange"
                    style={{ transform: `scaleY(${i === active ? (beat + 1) / BEATS : 0})`, transition: i === active ? `transform ${BEAT_MS}ms linear` : "transform 300ms" }}
                  />
                </span>
                <h3 className={`text-lg transition-colors duration-500 sm:text-xl ${i === active ? "text-white" : "text-mist group-hover:text-white"}`}>
                  {/* The button's hit area covers the whole step */}
                  <button type="button" onClick={() => play(i)} aria-current={i === active ? "step" : undefined} className="text-left after:absolute after:inset-0">
                    {item.title}
                  </button>
                </h3>
                <p className={`mt-1 text-[0.95rem] leading-normal transition-colors duration-500 ${i === active ? "text-white" : "text-mist group-hover:text-white"}`}>{item.text}</p>
              </li>
            ))}
          </ol>

          {/* Illustration only: the list says the same in words */}
          <div ref={stage} aria-hidden="true" className="relative h-[21rem] scroll-my-4 overflow-hidden rounded-lg bg-white text-ink lg:h-auto lg:min-h-[22rem]">
            <m.div key={active} className="absolute inset-0 p-5 sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
              <Scene beat={beat} />
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}

const show = (on: boolean) => `transition duration-500 ease-out ${on ? "" : "translate-y-2 opacity-0"}`;

/* The sun crosses the roof; the assistant's status never changes. */
const hours = [
  { time: "8:00 AM", you: "on a job site", x: 150, y: 172 },
  { time: "12:00 PM", you: "on a job site", x: 300, y: 72 },
  { time: "4:00 PM", you: "attending a meeting", x: 450, y: 172 },
  { time: "9:00 PM", you: "away from your phone", x: 490, y: 62 },
];

function Clock({ beat }: { beat: number }) {
  const h = hours[Math.min(beat, 3)];
  const dark = beat >= 3;
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <p className="font-display text-3xl font-extrabold tracking-tight whitespace-nowrap text-navy tabular-nums sm:text-5xl">{h.time}</p>
        <p className="text-right text-sm text-quiet sm:text-base">You: {h.you}</p>
      </div>
      <svg viewBox="0 0 600 265" className="min-h-0 w-full flex-1">
        <path d="M100 250V198L300 65 500 198V250z" fill="var(--color-navy)" />
        <path d="M60 232 300 72 540 232" fill="none" stroke="var(--color-orange)" strokeWidth="5" />
        <path d="M264 150h32v32h-32zM304 150h32v32h-32zM264 190h32v32h-32zM304 190h32v32h-32z" fill={dark ? "var(--color-orange)" : "#3a4c6e"} className="transition-[fill] duration-700" />
        <g style={{ transform: `translate(${h.x}px, ${h.y}px)`, transition: "transform 1s cubic-bezier(.4,0,.2,1)" }}>
          <circle r="24" fill={dark ? "var(--color-navy)" : "var(--color-orange)"} stroke="#fff" strokeWidth="5" className="transition-[fill] duration-700" />
          <circle r="16" cx="8" cy="-6" fill="#fff" className="transition-opacity duration-700" opacity={dark ? 1 : 0} />
        </g>
      </svg>
      <p className="mt-3 rounded-md bg-navy px-3 py-2.5 text-center text-sm font-semibold text-white sm:text-base">AI Sales Assistant: ready to respond</p>
    </div>
  );
}

/* Phrases in the homeowner's words become project details. */
const details = [
  { said: "leaking around the chimney", label: "Issue", value: "Leak at chimney" },
  { said: "asphalt shingles", label: "Material", value: "Asphalt shingle" },
  { said: "about fifteen years old", label: "Roof age", value: "About 15 years" },
  { said: "before the weekend", label: "Timing", value: "Before weekend" },
];
const between = ["Hi, our roof is ", ". It's ", ", ", ". Could someone take a look ", "?"];

function Understand({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <p className="font-display text-base leading-relaxed font-semibold min-[23rem]:text-lg text-navy sm:text-2xl sm:leading-relaxed">
        {details.map((d, i) => (
          <span key={d.label}>
            {between[i]}
            <span
              className="bg-no-repeat transition-[background-size] duration-700 ease-out"
              style={{ backgroundImage: "linear-gradient(#f9d5bf,#f9d5bf)", backgroundPosition: "0 85%", backgroundSize: beat > i ? "100% 55%" : "0% 55%" }}
            >
              {d.said}
            </span>
          </span>
        ))}
        {between.at(-1)}
      </p>
      <div className="grid grid-cols-2 gap-x-6 sm:gap-x-10">
        {details.map((d, i) => (
          <div key={d.label} className="border-t border-line py-2 sm:py-2.5">
            <p className="text-sm text-quiet">{d.label}</p>
            <p className={`text-[0.95rem] font-semibold text-navy sm:text-base ${show(beat > i)}`}>{d.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* A hesitant homeowner still leaves with a next step. */
function NextStep({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 text-sm min-[23rem]:gap-3 min-[23rem]:text-base sm:gap-4 sm:text-lg">
      <p className="max-w-[88%] self-end rounded-xl rounded-br-sm bg-line px-3.5 py-2.5 sm:px-4 sm:py-3">I need to think about it.</p>
      <p className={`max-w-[88%] self-start rounded-xl rounded-bl-sm bg-navy px-3.5 py-2.5 sm:px-4 sm:py-3 text-white ${show(beat >= 1)}`}>Of course. When would be a good time to follow up?</p>
      <p className={`max-w-[88%] self-end rounded-xl rounded-br-sm bg-line px-3.5 py-2.5 sm:px-4 sm:py-3 ${show(beat >= 2)}`}>Thursday afternoon works.</p>
      <p className={`mt-2 border-l-4 border-orange py-1 pl-4 ${show(beat >= 3)}`}>
        <span className="block text-sm text-quiet">Next step</span>
        <span className="font-display text-xl font-bold text-navy sm:text-2xl">Follow-up agreed</span>
      </p>
    </div>
  );
}

/* Touchpoints climb the slope toward the ridge. */
const climb = ["Conversation", "Follow-up", "Homeowner engaged", "Opportunity moving"];

function FollowUp({ beat }: { beat: number }) {
  const at = Math.min(beat, climb.length - 1);
  const x = (i: number) => 6 + i * 28;
  const y = (i: number) => 78 - i * 19;
  return (
    <div className="relative h-full">
      {["#c9cdd4", "var(--color-orange)"].map((stroke, n) => (
        <svg key={stroke} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" style={n ? { clipPath: `inset(0 ${100 - x(at)}% 0 0)`, transition: "clip-path 900ms ease-out" } : undefined}>
          <path d={`M${x(0)} ${y(0)} ${x(3)} ${y(3)}`} stroke={stroke} strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      {climb.map((c, i) => (
        <div key={c} className="absolute" style={{ left: `${x(i)}%`, top: `${y(i)}%` }}>
          <span className={`absolute -top-3 -left-3 size-6 rotate-45 border-4 border-white transition-colors delay-300 duration-500 ${beat >= i ? "bg-orange" : "bg-[#c9cdd4]"}`} />
          <p className={`absolute w-24 font-display text-sm leading-tight font-bold transition-colors delay-300 duration-500 sm:w-32 sm:text-lg sm:leading-tight ${i > 1 ? "right-0 bottom-5 text-right" : "top-5 -left-3"} ${beat >= i ? "text-navy" : "text-quiet"}`}>{c}</p>
        </div>
      ))}
    </div>
  );
}
