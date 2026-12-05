import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import Photo from "./Photo";
import Reveal from "./Reveal";

const facts = [
  { label: "Practice", value: "Women-led design studio" },
  { label: "Studios", value: "Shivamogga · Udupi" },
  { label: "Built in", value: "Stainless steel, no wood" },
];

// Belief: who the studio is and why it builds in steel, in two sentences.
// The photograph becomes the founders' portrait after the shoot.
export default function Studio() {
  return (
    <section id="about" aria-labelledby="studio-title" className="section border-b border-line">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-0">
        <Reveal variant="media" className="lg:col-span-5">
          <div className="media aspect-[4/5] w-full max-w-[520px]">
            <Photo image={images.studioSamples} sizes="(max-width: 1024px) 92vw, 40vw" />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="studio-title" className="display h-lg">
            A design studio that builds in steel.
          </h2>
          <p className="lede mt-6 max-w-[54ch]">
            We are a women-led studio from the Western Ghats. We plan each room
            with you, choose its colours and stones together, and build every
            cabinet on a stainless-steel core, so the room you design is the
            room you keep.
          </p>

          <dl className="mt-8 border-t border-steel-line-strong">
            {facts.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[5.75rem_1fr] items-baseline gap-x-4 border-b border-steel-line-strong py-3 text-[15px]"
              >
                <dt className="caption text-steel-ink">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <a href="#contact" className="link-line mt-8">
            Visit a studio
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
