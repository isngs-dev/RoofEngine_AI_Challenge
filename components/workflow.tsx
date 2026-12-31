"use client";

import { m } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Reveal, useSteps } from "./motion";
import { StageArt } from "./stage-art";

const stages = [
  { title: "Google & Meta Advertising", text: "Attract homeowners actively looking for roofing services." },
  { title: "Dedicated Landing Pages", text: "Turn advertising traffic into homeowner inquiries." },
  { title: "AI Sales Assistant", text: "Engage incoming prospects and capture important project details." },
  { title: "Automated Follow-Ups", text: "Keep potential customers connected with your business." },
  { title: "Appointment Scheduling", text: "Help interested homeowners move towards booking an inspection." },
  { title: "CRM & Integrations", text: "Keep your inquiries, conversations, and customer information organized." },
];
const AI = 2;
// Desktop: how far each stage sits below the ridge, in rem. The AI Sales Assistant is the ridge.
const drop = [11, 5.5, 0, 3.7, 7.35, 11];

export function Workflow() {
  const { ref, step, pick } = useSteps(stages.length - 1, 750);

  return (
    <section id="growth-system" aria-labelledby="workflow-title" className="overflow-hidden bg-white py-20 lg:py-28">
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

        <div ref={ref} className="relative mt-14 lg:mt-16">
          <Roofline step={step} />
          <ol className="relative lg:grid lg:grid-cols-6 lg:gap-4 xl:gap-6">
            {stages.map((s, i) => {
              const on = i <= step;
              const ai = i === AI;
              return (
                <li key={s.title} className="relative pb-10 pl-9 last:pb-0 sm:pl-14 lg:mt-(--drop) lg:p-0" style={{ "--drop": `${drop[i]}rem` } as React.CSSProperties}>
                  {/* Phone and tablet: vertical connector */}
                  {i < stages.length - 1 && (
                    <span aria-hidden="true" className="absolute top-3 bottom-[-0.75rem] left-[0.6875rem] w-0.5 bg-line lg:hidden">
                      <span className={`block size-full origin-top bg-orange transition-transform duration-700 ease-out ${i < step ? "" : "scale-y-0"}`} />
                    </span>
                  )}
                  <span aria-hidden="true" className={`absolute top-1 left-0 size-6 scale-75 rotate-45 border-4 border-white transition-colors duration-500 lg:hidden ${on ? "bg-orange" : "bg-mist"}`} />

                  <div onMouseEnter={() => pick(i)} className="group grid gap-4 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-8 lg:block">
                    <div
                      className={`relative h-44 w-full overflow-hidden rounded-md border transition duration-500 ease-out group-hover:-translate-y-1.5 max-sm:max-w-[15rem] ${ai ? "border-navy bg-navy lg:h-52" : "bg-white"} ${
                        i === step ? "border-orange shadow-[0_0_0_2px_var(--color-orange),0_24px_36px_-24px_rgb(16_29_53/0.55)]" : ai ? "" : "border-[#c9cdd4]"
                      } ${on ? "" : "lg:translate-y-3"}`}
                    >
                      <StageArt stage={i} />
                      <button
                        type="button"
                        onClick={() => pick(i)}
                        onFocus={() => pick(i)}
                        aria-current={i === step ? "step" : undefined}
                        aria-label={`Follow the workflow to stage ${i + 1}: ${s.title}`}
                        className="absolute inset-0 -outline-offset-4"
                      />
                    </div>
                    <div className="lg:mt-5">
                      <p className="font-display text-sm font-bold text-quiet">0{i + 1}</p>
                      <h3 className="mt-1 text-xl leading-tight text-navy lg:text-[1.05rem] xl:text-[1.15rem]">{s.title}</h3>
                      <p className="mt-2 max-w-sm text-quiet lg:text-[0.9rem] lg:leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-14 border-t-2 border-navy pt-6 lg:mt-20 lg:ml-auto lg:w-7/12">
          <p className="font-display text-xl leading-snug font-bold text-navy sm:text-2xl">Everything works together to help your roofing business move from generating inquiries to creating more inspection opportunities.</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Desktop connector: one path up the roof to the AI Sales Assistant and down the other side. */
function Roofline({ step }: { step: number }) {
  // Card centres at (i + 0.5)/6 of the width; y is the drop plus half a card, in rem on a 24rem-tall canvas.
  const pts = drop.map((d, i) => ({ x: ((i + 0.5) / 6) * 100, y: d + 5.5 }));
  const d = `M${pts.map((p) => `${p.x.toFixed(2)} ${((p.y / 24) * 100).toFixed(2)}`).join("L")}`;
  const ridge = pts[AI];
  return (
    <div aria-hidden="true" className="absolute inset-0 hidden lg:block">
      {/* The house these stages build */}
      <div
        className="absolute -inset-x-8 top-0 -bottom-10 bg-warm"
        style={{ clipPath: `polygon(0 ${pts[0].y + 3.2}rem, ${ridge.x}% ${ridge.y - 2}rem, 100% ${pts[5].y + 3}rem, 100% 100%, 0 100%)` }}
      />
      <div className="absolute inset-x-0 top-0 h-96">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d={d} fill="none" stroke="#c9cdd4" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <m.div className="absolute inset-0" initial={false} animate={{ clipPath: `inset(0 ${(100 - pts[step].x).toFixed(2)}% 0 0)` }} transition={{ duration: 0.7 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
            <path d={d} fill="none" stroke="var(--color-orange)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
          </svg>
        </m.div>
        {pts.slice(1).map((p, i) => {
          const from = pts[i];
          return (
            <span
              key={p.x}
              className={`absolute z-10 -mt-3.5 -ml-3.5 grid size-7 place-items-center rounded-full border-2 border-white text-navy transition-[background-color,scale] duration-500 ${i < step ? "bg-orange" : "scale-75 bg-[#c9cdd4]"}`}
              style={{ left: `${(from.x + p.x) / 2}%`, top: `${(from.y + p.y) / 2}rem` }}
            >
              <ChevronRight size={16} strokeWidth={3} />
            </span>
          );
        })}
      </div>
    </div>
  );
}
