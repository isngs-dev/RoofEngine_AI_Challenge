"use client";

import { m } from "framer-motion";
import { BotMessageSquare, Phone, PhoneOff, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { PauseButton } from "./motion";

const LENGTH = 30;
const script = [
  { at: 0, ai: true, text: "Hi, thanks for reaching out about your roof. What's going on?" },
  { at: 5, ai: false, text: "We have a leak near the chimney." },
  { at: 9, ai: true, text: "Sorry to hear that. Is water coming in right now?" },
  { at: 14, ai: false, text: "Only when it rains hard." },
  { at: 18, ai: true, text: "Got it. Roughly how old is the roof?" },
  { at: 22, ai: false, text: "About fifteen years." },
  { at: 25, ai: true, text: "Thanks, that helps. Would you like to set up an inspection?" },
];

type Phase = "incoming" | "live" | "ended";

export function HeroPhone() {
  const [phase, setPhase] = useState<Phase>("incoming");
  const [sec, setSec] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (phase !== "live" || paused) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase, paused]);

  const live = phase === "live" && sec < LENGTH;
  const ended = phase === "ended" || (phase === "live" && sec >= LENGTH);
  const start = () => {
    setSec(0);
    setPaused(false);
    setPhase("live");
  };
  const lines = script.filter((l) => l.at <= sec);
  const aiSpeaking = lines.at(-1)?.ai;

  return (
    <div data-paused={paused || undefined} className="hero-phone relative w-[17.5rem] rounded-[2.6rem] bg-[#0a1324] p-2 shadow-[0_40px_70px_-30px_rgb(0_0_0/0.75),0_0_0_1px_rgb(255_255_255/0.14)] sm:w-[18.5rem]">
      <div className="hero-screen flex max-lg:h-[34rem] flex-col overflow-hidden rounded-[2.1rem] bg-white">
        <div className="flex items-center justify-between px-6 pt-4 text-xs font-semibold text-navy">
          <span>Interactive preview</span>
          <span className="mr-2 ml-auto tabular-nums" aria-hidden="true">
            0:{String(Math.min(sec, LENGTH)).padStart(2, "0")} / 0:30
          </span>
          <PauseButton paused={paused} onClick={() => setPaused(!paused)} className="-my-2 -mr-2 size-9" />
        </div>
        <div className="mx-6 mt-3 h-[3px] bg-line" aria-hidden="true">
          <div className="h-full origin-left bg-orange transition-transform duration-1000 ease-linear" style={{ transform: `scaleX(${Math.min(sec, LENGTH) / LENGTH})` }} />
        </div>

        {phase === "incoming" && (
          <>
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <span aria-hidden="true" className="grid size-16 place-items-center rounded-2xl bg-navy text-white">
                <BotMessageSquare size={36} strokeWidth={1.75} />
              </span>
              <p className="mt-5 font-display text-2xl font-bold tracking-tight text-navy">AI Sales Assistant</p>
              <p className="mt-1 text-sm text-quiet">Incoming call</p>
              <GableWave bars={26} className="mt-6 h-16 w-full text-navy" lit={13} />
            </div>
            <div className="flex justify-between px-10 pb-7">
              <CallButton label="Decline" tone="dark" onClick={() => setPhase("ended")}>
                <PhoneOff size={22} />
              </CallButton>
              <CallButton label="Answer" tone="orange" onClick={start} pulse>
                <Phone size={22} />
              </CallButton>
            </div>
          </>
        )}

        {live && (
          <>
            <div className="flex items-center gap-3 border-b border-line px-6 pt-4 pb-3">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-navy text-white">
                <BotMessageSquare size={18} />
              </span>
              <p className="text-sm font-semibold text-navy">AI Sales Assistant</p>
            </div>
            <div role="log" aria-label="Example conversation" className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden mask-t-from-88% px-4 py-3">
              {lines.map((l) => (
                <m.p
                  key={l.at}
                  layout="position"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`max-w-[86%] rounded-xl px-3.5 py-2.5 text-sm leading-snug ${l.ai ? "self-start rounded-bl-sm bg-navy text-white" : "self-end rounded-br-sm bg-line text-ink"}`}
                >
                  <span className="sr-only">{l.ai ? "AI: " : "Homeowner: "}</span>
                  {l.text}
                </m.p>
              ))}
            </div>
            <div className="flex items-center gap-4 border-t border-line px-5 py-4">
              <GableWave bars={22} className={`h-10 flex-1 transition-colors ${aiSpeaking ? "text-navy" : "text-mist"}`} lit={aiSpeaking ? 22 : 0} />
              <button type="button" onClick={() => setPhase("ended")} aria-label="End preview" className="grid size-12 place-items-center rounded-full bg-navy text-white transition hover:bg-navy-2 active:scale-95">
                <PhoneOff size={20} aria-hidden="true" />
              </button>
            </div>
          </>
        )}

        {ended && (
          <div className="flex flex-1 flex-col justify-end px-6 pb-7" role="status">
            <GableWave bars={26} animate={false} lit={26} className="mb-8 h-24 w-full" />
            <p className="font-display text-2xl leading-tight font-bold tracking-tight text-navy">That was a preview. The real call is better.</p>
            <a href={FORM_HREF} className="btn mt-6 w-full">
              Call Me!
            </a>
            <button type="button" onClick={start} className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-navy hover:underline">
              <RotateCcw size={15} aria-hidden="true" /> Play the preview
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CallButton({ label, tone, pulse, onClick, children }: { label: string; tone: "dark" | "orange"; pulse?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="group flex flex-col items-center gap-2 text-xs font-semibold text-navy">
      <span className="relative grid size-16 place-items-center">
        {pulse && <span className="ring absolute inset-0 rounded-full bg-orange" />}
        <span className={`relative grid size-16 place-items-center rounded-full transition group-hover:scale-105 group-active:scale-95 ${tone === "dark" ? "bg-navy text-white" : "bg-orange text-navy"}`}>{children}</span>
      </span>
      {label}
    </button>
  );
}
