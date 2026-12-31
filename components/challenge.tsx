import { ArrowRight, Check, Phone } from "lucide-react";
import { FORM_HREF } from "@/lib/site";
import { GableWave } from "./gable-wave";
import { Reveal } from "./motion";
import { StageFlow } from "./stage-flow";

const stages = [
  { label: "Submit", title: "You submit your inquiry", text: "Six quick details, including the number we should call.", art: <SubmitArt /> },
  { label: "Ring", title: "AI initiates the call", text: "Our AI Sales Assistant calls you. Keep your phone nearby.", art: <RingArt /> },
  { label: "Talk", title: "You have a real conversation", text: "Tell it about your roofing needs and ask it questions.", art: <TalkArt /> },
  { label: "Experience", title: "You experience AI assistance", text: "Hear for yourself what an AI Sales Assistant on your team could look like.", art: <ExperienceArt /> },
];

export function Challenge() {
  return (
    <section id="the-challenge" aria-labelledby="challenge-title" className="overflow-hidden bg-warm py-20 lg:py-28">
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

        <StageFlow stages={stages} drop={[7, 3.5, 0, 3.5]} everyMs={1200} height={14} house="bg-white" />

        <p className="mt-10 text-sm text-quiet lg:mt-16">This is an illustration. Your real call starts only after you submit the form.</p>
        <div className="mt-6 flex flex-col gap-6 border-t border-mist pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <p className="max-w-2xl font-display text-lg font-semibold text-ink">In just one conversation, you&apos;ll discover what having an AI Sales Assistant on your team could look like.</p>
          <a href={FORM_HREF} className="btn w-full shrink-0 sm:w-auto">
            I&apos;m Ready. Call Me! <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function SubmitArt() {
  return (
    <div className="flex h-full flex-col justify-between p-4">
      {["Full Name", "Roofing Company Name", "Phone Number"].map((label, i) => (
        <div key={label}>
          <p className="font-semibold">{label}</p>
          <div className="mt-1 h-6 rounded-sm border border-mist p-1.5">
            <div className="h-full bg-line" style={{ width: ["52%", "70%", "44%"][i] }} />
          </div>
        </div>
      ))}
      <span className="grid h-8 place-items-center rounded-sm bg-orange font-display text-xs font-extrabold">Call me</span>
    </div>
  );
}

function RingArt() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-4 text-center">
      <div className="relative">
        {[0, 0.7, 1.4].map((d) => (
          <span key={d} className="ring absolute inset-0 rounded-full border-2 border-orange" style={{ animationDelay: `${d}s` }} />
        ))}
        <span className="relative grid size-20 place-items-center rounded-full bg-orange"><Phone size={30} /></span>
      </div>
      <p className="mt-8 font-display text-base font-bold">AI Sales Assistant</p>
      <p className="mt-1 text-xs text-quiet">Calling the number you entered</p>
    </div>
  );
}

function TalkArt() {
  return (
    <div className="flex h-full flex-col justify-between p-4 text-white">
      {[
        { who: "You", text: "I need a quote for a roof replacement." },
        { who: "AI", text: "Happy to help. Can you tell me about the property?" },
        { who: "You", text: "It's a two-story home with asphalt shingles." },
      ].map((r) => (
        <div key={r.text}>
          <div className="flex items-center gap-2.5">
            <span className={`w-6 font-display text-xs font-bold ${r.who === "AI" ? "text-orange" : ""}`}>{r.who}</span>
            <GableWave bars={24} lit={r.who === "AI" ? 24 : 0} className="h-5 min-w-0 flex-1 text-[#6d7f9f]" />
          </div>
          <p className="mt-1 leading-snug">{r.text}</p>
        </div>
      ))}
    </div>
  );
}

function ExperienceArt() {
  return (
    <div className="flex h-full flex-col p-4">
      <GableWave bars={28} lit={28} base className="h-20 w-full" />
      <div className="flex flex-1 flex-col border-t-2 border-navy">
        {["Responds", "Understands your requirements", "Keeps the conversation moving"].map((t) => (
          <p key={t} className="flex flex-1 items-center justify-between gap-2 border-b border-line text-xs font-semibold last:border-0">
            {t} <Check size={14} className="shrink-0 text-orange" strokeWidth={3} />
          </p>
        ))}
      </div>
    </div>
  );
}
