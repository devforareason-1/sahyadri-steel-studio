import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import Photo from "./Photo";
import Reveal from "./Reveal";

const facts = [
  { label: "Practice", value: "Women-led design studio" },
  { label: "Studios", value: "Shivamogga · Udupi" },
  {
    label: "Built in",
    value: "Stainless steel, no wood",
  },
];

// Who the studio is: balanced 4:5 editorial lookbook plate alongside a crisp
// right-column typographic hierarchy and tightened hairline metadata list.
export default function Studio() {
  return (
    <section
      id="about"
      data-tone="stone"
      aria-labelledby="studio-title"
      className="section border-b border-line bg-ivory-deep pt-[clamp(44px,5vw,76px)]! pb-[clamp(48px,5.5vw,84px)]!"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
          <Reveal variant="media" className="lg:col-span-5">
            <div className="media mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-lg border border-line-strong/65 bg-travertine/35 shadow-[0_14px_38px_-20px_rgb(43_33_27/0.2)] lg:mx-0 lg:max-w-none">
              <Photo image={images.studioSamples} sizes="(max-width: 1024px) 92vw, 40vw" />
            </div>
            <p className="caption mx-auto mt-3 max-w-[460px] text-steel-ink lg:mx-0 lg:max-w-none">
              Brushed stainless steel · Wood-grain finish · White marble
            </p>
          </Reveal>

          <Reveal className="flex flex-col lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-[#666a6e]">OUR STUDIO</p>
            <h2
              id="studio-title"
              className="display mt-3 text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.06] text-graphite"
            >
              Crafted for Life: <em>Beyond the Monsoon.</em>
            </h2>

            <p className="lede mt-5 max-w-[56ch]">
              Sahyadri Steel Studio is a women-led interior design studio. We
              plan each space with you, choose its finishes together, and make
              it on a steel core that will not swell, warp or rot through the
              Malnad monsoon or the coastal damp.
            </p>

            <dl className="mt-6 border-t border-steel-line-strong/70">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="grid grid-cols-[5.75rem_1fr] items-baseline gap-x-4 border-b border-steel-line-strong/70 py-2.5 text-[15px]"
                >
                  <dt className="caption text-steel-ink">{f.label}</dt>
                  <dd className="text-graphite">{f.value}</dd>
                </div>
              ))}
            </dl>

            <a href="#contact" className="link-line mt-6 self-start">
              Talk to a studio
              <ArrowRight size={15} strokeWidth={1.6} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
