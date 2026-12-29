import { Check } from "lucide-react";
import { GableWave } from "./gable-wave";

/** Six miniature product screens, one per workflow stage. Decorative: the copy sits beside them. */
export function StageArt({ stage }: { stage: number }) {
  return <div aria-hidden="true" className="h-full text-[0.7rem] leading-tight text-navy">{art[stage]}</div>;
}

const bar = (w: string, c = "bg-line") => <span className={`block h-1.5 ${c}`} style={{ width: w }} />;

const art = [
  // Advertising: a search with a sponsored result
  <div key="ads" className="flex h-full flex-col gap-2.5 p-3">
    <div className="truncate rounded-full border border-mist px-2.5 py-1.5">roof repair near me</div>
    <div className="flex-1 border-l-[3px] border-orange pl-2.5">
      <p className="font-bold">Sponsored</p>
      <p className="mt-1 font-display text-[0.82rem] font-bold">Your Roofing Company</p>
      <div className="mt-2 space-y-1.5">{bar("92%")}{bar("66%")}</div>
    </div>
    <div className="space-y-1.5 pl-3.5">{bar("55%")}{bar("80%")}</div>
  </div>,
  // Landing page: a page with a pitched hero and a form
  <div key="page" className="flex h-full flex-col">
    <div className="flex gap-1 border-b border-line px-3 py-2">{[0, 1, 2].map((d) => <span key={d} className="size-1.5 rounded-full bg-mist" />)}</div>
    <div className="relative h-[4.25rem] bg-navy p-3">
      <div className="space-y-1.5">{bar("58%", "bg-white")}{bar("40%", "bg-white")}</div>
      <div className="absolute inset-x-0 bottom-0 h-7 bg-white [clip-path:polygon(0_100%,68%_15%,100%_65%,100%_100%)]" />
    </div>
    <div className="flex flex-1 flex-col justify-end gap-1.5 p-3">
      <span className="h-4 border border-mist" />
      <span className="h-4 border border-mist" />
      <span className="grid h-6 place-items-center bg-orange font-bold">Get in touch</span>
    </div>
  </div>,
  // AI Sales Assistant: a live conversation
  <div key="ai" className="flex h-full flex-col justify-between p-4 text-white">
    <p className="font-display text-sm font-bold">In conversation</p>
    <GableWave bars={24} lit={24} className="h-16 w-full" />
    <div className="space-y-1.5">
      {["Leak near chimney", "Roof age: 15 years"].map((t) => (
        <p key={t} className="flex items-center gap-1.5"><Check size={12} className="shrink-0 text-orange" strokeWidth={3} /> {t}</p>
      ))}
    </div>
  </div>,
  // Follow-ups: a sequence, with the homeowner answering
  <div key="follow" className="flex h-full flex-col justify-center gap-2 p-3">
    <p className="w-4/5 rounded-lg rounded-bl-none bg-line px-2.5 py-2">Still thinking about your roof?</p>
    <p className="w-4/5 rounded-lg rounded-bl-none bg-line px-2.5 py-2">Happy to answer any questions.</p>
    <p className="self-end rounded-lg rounded-br-none bg-navy px-2.5 py-2 text-white">Yes, let&apos;s talk</p>
  </div>,
  // Scheduling: a week with one slot taken
  <div key="cal" className="flex h-full flex-col p-3">
    <div className="grid grid-cols-5 text-center font-bold">{["M", "T", "W", "T", "F"].map((d, i) => <span key={i}>{d}</span>)}</div>
    <div className="mt-2 grid flex-1 grid-cols-5 grid-rows-4 gap-1">
      {Array.from({ length: 20 }, (_, i) => <span key={i} className={i === 8 ? "grid place-items-center bg-orange" : "bg-line"}>{i === 8 && <Check size={12} strokeWidth={3} />}</span>)}
    </div>
    <p className="mt-2 font-bold">Inspection</p>
  </div>,
  // CRM: one organised record
  <div key="crm" className="flex h-full flex-col p-3">
    <p className="border-b-2 border-navy pb-2 font-display text-[0.82rem] font-bold">Homeowner record</p>
    {["Inquiry", "Conversation", "Follow-ups", "Inspection"].map((r) => (
      <p key={r} className="flex flex-1 items-center justify-between border-b border-line last:border-0">{r} <Check size={12} className="text-orange" strokeWidth={3} /></p>
    ))}
  </div>,
];
