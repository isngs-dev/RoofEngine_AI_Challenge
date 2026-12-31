import { Reveal } from "./motion";
import { art } from "./stage-art";
import { StageFlow } from "./stage-flow";

const stages = [
  { title: "Google & Meta Advertising", text: "Attract homeowners actively looking for roofing services." },
  { title: "Dedicated Landing Pages", text: "Turn advertising traffic into homeowner inquiries." },
  { title: "AI Sales Assistant", text: "Engage incoming prospects and capture important project details." },
  { title: "Automated Follow-Ups", text: "Keep potential customers connected with your business." },
  { title: "Appointment Scheduling", text: "Help interested homeowners move towards booking an inspection." },
  { title: "CRM & Integrations", text: "Keep your inquiries, conversations, and customer information organized." },
].map((s, i) => ({ ...s, art: art[i] }));
// Desktop: how far each stage sits below the ridge, in rem. The AI Sales Assistant is the ridge.
const drop = [11, 5.5, 0, 3.7, 7.35, 11];

export function Workflow() {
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

        <StageFlow stages={stages} drop={drop} everyMs={750} />

        <Reveal className="mt-14 border-t-2 border-navy pt-6 lg:mt-20 lg:ml-auto lg:w-7/12">
          <p className="font-display text-xl leading-snug font-bold text-navy sm:text-2xl">Everything works together to help your roofing business move from generating inquiries to creating more inspection opportunities.</p>
        </Reveal>
      </div>
    </section>
  );
}
