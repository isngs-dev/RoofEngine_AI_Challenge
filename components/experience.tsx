import { LeadForm } from "./lead-form";
import { Reveal } from "./motion";

export function Experience() {
  return (
    <section id="start-challenge" aria-labelledby="experience-title" className="bg-warm pt-20 pb-28 lg:pt-28 lg:pb-44">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="experience-title" className="title text-navy">Ready to Experience Your AI Sales Assistant?</h2>
          <p className="mt-6 max-w-md font-display text-lg font-semibold text-ink">You&apos;ve read about it. Now it&apos;s time to experience it.</p>
          <p className="mt-4 max-w-md text-quiet">Submit your details below, and our AI Sales Assistant will give you a call so you can have a live conversation and see what it can do.</p>
          <p className="mt-6 max-w-md border-l-[3px] border-orange pl-5 font-medium text-ink max-lg:hidden">Imagine having this same level of responsiveness working for your roofing business every day.</p>
        </Reveal>
        <LeadForm />
        <p className="border-l-[3px] border-orange pl-5 font-medium text-ink lg:hidden">Imagine having this same level of responsiveness working for your roofing business every day.</p>
      </div>
    </section>
  );
}
