"use client";

import { m } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { useSteps } from "./motion";

type Stage = { title: string; text: string; art: ReactNode; label?: string };
const RIDGE = 2; // The third card is the dark one at the top of the roof

/**
 * Numbered cards laid out along a roofline. Used by The Challenge and the Growth System.
 * Desktop: `drop` is how far each card sits below the ridge and `height` is the card height, both in rem.
 */
export function StageFlow({ stages, drop, everyMs, height = 11, house = "bg-warm" }: { stages: Stage[]; drop: number[]; everyMs: number; height?: number; house?: string }) {
  const { ref, step, pick } = useSteps(stages.length - 1, everyMs);

  return (
    <div ref={ref} className="relative mt-14 lg:mt-16">
      <Roofline step={step} drop={drop} height={height} house={house} />
      <ol className="relative lg:grid lg:grid-cols-[repeat(var(--count),minmax(0,1fr))] lg:gap-4 xl:gap-6" style={{ "--count": stages.length, "--card": `${height}rem` } as React.CSSProperties}>
        {stages.map((s, i) => {
          const on = i <= step;
          const ridge = i === RIDGE;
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
                  className={`relative h-(--card) w-full overflow-hidden rounded-md border transition duration-500 ease-out group-hover:-translate-y-1.5 max-sm:max-w-[15rem] ${ridge ? "border-navy bg-navy lg:h-[calc(var(--card)+2rem)]" : "bg-white"} ${
                    i === step ? "border-orange shadow-[0_0_0_2px_var(--color-orange),0_24px_36px_-24px_rgb(16_29_53/0.55)]" : ridge ? "" : "border-[#c9cdd4]"
                  } ${on ? "" : "lg:translate-y-3"}`}
                >
                  <div aria-hidden="true" className="h-full text-[0.7rem] leading-tight text-navy">{s.art}</div>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    onFocus={() => pick(i)}
                    aria-current={i === step ? "step" : undefined}
                    aria-label={`Go to step ${i + 1}: ${s.title}`}
                    className="absolute inset-0 -outline-offset-4"
                  />
                </div>
                <div className="lg:mt-5">
                  <p className="font-display text-sm font-bold text-quiet">0{i + 1}{s.label && ` · ${s.label}`}</p>
                  <h3 className="mt-1 text-xl leading-tight text-navy lg:text-[1.05rem] xl:text-[1.15rem]">{s.title}</h3>
                  <p className="mt-2 max-w-sm text-quiet lg:text-[0.9rem] lg:leading-relaxed">{s.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Desktop connector: one path up the roof to the ridge and down the other side. */
function Roofline({ step, drop, height, house }: { step: number; drop: number[]; height: number; house: string }) {
  // Card centres at (i + 0.5)/count of the width; y is the drop plus half a card, in rem on a 24rem-tall canvas.
  const pts = drop.map((d, i) => ({ x: ((i + 0.5) / drop.length) * 100, y: d + height / 2 }));
  const d = `M${pts.map((p) => `${p.x.toFixed(2)} ${((p.y / 24) * 100).toFixed(2)}`).join("L")}`;
  const ridge = pts[RIDGE];
  return (
    <div aria-hidden="true" className="absolute inset-0 hidden lg:block">
      {/* The house these stages build */}
      <div
        className={`absolute -inset-x-8 top-0 -bottom-10 ${house}`}
        style={{ clipPath: `polygon(0 ${pts[0].y + 3.2}rem, ${ridge.x}% ${ridge.y - 2}rem, 100% ${pts[pts.length - 1].y + 3}rem, 100% 100%, 0 100%)` }}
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
