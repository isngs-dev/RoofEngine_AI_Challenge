"use client";

import { BotMessageSquare, Check } from "lucide-react";
import { PauseButton, useLoop } from "./motion";

const messages = [
  { ai: false, text: "I noticed a few missing shingles after last night's storm." },
  { ai: true, text: "Thanks for letting us know. Is any water getting inside?" },
  { ai: false, text: "No, just shingles on the back of the house." },
  { ai: true, text: "Good to hear. Would you like to set up an inspection?" },
];
// `at` is how many messages have been exchanged when the assistant can note the detail.
const details = [
  { at: 1, label: "Issue", value: "Missing shingles after a storm" },
  { at: 3, label: "Water inside", value: "No" },
  { at: 3, label: "Location", value: "Back of the house" },
  { at: 4, label: "Next step", value: "Inspection offered" },
];

/** A homeowner inquiry being handled: the conversation on the left, what the assistant noted on the right. */
export function AssistantPanel() {
  const { ref, tick, paused, toggle, still } = useLoop<HTMLElement>(messages.length + 3, 1300); // 3 extra beats to read the result
  const said = still ? messages.length : Math.min(tick + 1, messages.length); // The first message is always there, so the panel never looks empty.

  return (
    <figure ref={ref} className="mx-auto max-w-5xl text-left">
      <div className="mx-3 overflow-hidden rounded-lg bg-white text-ink sm:mx-8">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-white">
            <BotMessageSquare size={22} />
          </span>
          <div className="flex-1 sm:flex sm:items-center sm:justify-between">
            <p className="font-display text-lg leading-snug font-bold text-navy">AI Sales Assistant</p>
            <p className="text-sm text-quiet">New homeowner inquiry</p>
          </div>
          <PauseButton paused={paused} onClick={toggle} className="size-11 motion-reduce:hidden" />
        </div>
        <div className="grid lg:grid-cols-[1.55fr_1fr]">
          <ol className="flex flex-col gap-3 p-5 sm:p-7">
            {messages.map((msg, i) => {
              const shown = i < said;
              const typing = msg.ai && i === said;
              return (
                <li key={msg.text} className={`relative max-w-[88%] sm:max-w-[75%] ${msg.ai ? "self-start" : "self-end"}`}>
                  {typing && (
                    <span aria-hidden="true" className="absolute top-0 left-0 flex h-11 items-center gap-1.5 rounded-xl rounded-bl-sm bg-navy px-4">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="size-1.5 animate-pulse rounded-full bg-white" style={{ animationDelay: `${d * 0.2}s`, animationPlayState: paused ? "paused" : "running" }} />
                      ))}
                    </span>
                  )}
                  <p
                    data-reveal
                    className={`rounded-xl px-4 py-2.5 transition duration-500 ease-out ${msg.ai ? "rounded-bl-sm bg-navy text-white" : "rounded-br-sm bg-line"} ${shown ? "" : "translate-y-2 opacity-0"}`}
                  >
                    <span className="sr-only">{msg.ai ? "AI: " : "Homeowner: "}</span>
                    {msg.text}
                  </p>
                </li>
              );
            })}
          </ol>
          <div className="border-t border-line bg-warm p-5 sm:p-7 lg:border-t-0 lg:border-l">
            <p className="font-display font-bold text-navy">Project details</p>
            <dl className="mt-2 grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8">
              {details.map((d) => (
                <div key={d.label} className="flex items-start justify-between gap-3 border-b border-[#dcdee2] py-3 lg:last:border-0">
                  <div>
                    <dt className="text-sm text-quiet">{d.label}</dt>
                    <dd data-reveal className={`font-semibold text-navy transition duration-500 ${said >= d.at ? "" : "opacity-0"}`}>{d.value}</dd>
                  </div>
                  <span aria-hidden="true" className={`mt-1 grid size-6 shrink-0 place-items-center rounded-full transition duration-500 ${said >= d.at ? "bg-orange text-navy" : "bg-line text-transparent"}`}>
                    <Check size={14} strokeWidth={3} />
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-mist">Example conversation</figcaption>
    </figure>
  );
}
