import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import Photo from "./Photo";
import Reveal from "./Reveal";

const reasons = [
  { title: "No wood", text: "Carcasses, shelves and fittings are steel, so nothing swells, warps or rots." },
  { title: "Water and steam", text: "Made for sinks, monsoons and bathrooms that never quite dry." },
  { title: "Termites and fire", text: "Nothing for pests to eat, and a carcass that will not feed a fire." },
  { title: "Wipe-clean", text: "Non-porous surfaces with no grain for food or damp to settle in." },
];

// The material: what the cabinet is made of (steel) and what you see (the
// finish you choose). This is the one place on the home page that talks
// about the monsoon. After the shoot, the photograph becomes the open-door
// moment: a lacquered front swinging open onto the steel box.
export default function WhySteel() {
  return (
    <section id="material" aria-labelledby="material-title" className="section border-b border-line">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-0">
        <Reveal variant="media" className="lg:col-span-5">
          <div className="media aspect-[4/5] w-full max-w-[520px]">
            <Photo image={images.accessoryTandem} sizes="(max-width: 1024px) 92vw, 40vw" />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <h2 id="material-title" className="display h-lg">
            Colour outside. <em>Steel inside.</em>
          </h2>
          <p className="lede mt-6 max-w-[54ch]">
            The fronts are yours: lacquer in a RAL colour, glass, stone or
            concrete finishes. Behind them, every box, shelf and fitting is
            stainless steel, so a monsoon, a leaking trap or a steaming pot
            has nothing to swell or rot.
          </p>

          <dl className="mt-8 grid gap-x-8 border-t border-steel-line-strong sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-b border-steel-line-strong py-4">
                <dt className="font-medium">{r.title}</dt>
                <dd className="note mt-1">{r.text}</dd>
              </div>
            ))}
          </dl>

          <Link href="/finishes" className="link-line mt-8">
            Try the finish builder
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
