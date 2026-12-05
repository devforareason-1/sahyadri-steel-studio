import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { accessories } from "@/data/content";
import Photo from "./Photo";
import Reveal from "./Reveal";

// The fittings the studio plans into a kitchen, sized consistently at 4:5 (800x1000)
// with uniform row alignment alongside the sticky section intro.
export default function Accessories() {
  return (
    <section aria-labelledby="accessories-title" data-tone="light" className="section">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-0">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-height)+32px)] lg:col-span-4 lg:self-start lg:pr-10">
          <h2 id="accessories-title" className="display h-lg">
            A place for <em>everything.</em>
          </h2>
          <p className="lede mt-6 max-w-[440px]">
            Pull-outs, corner units and drawers that bring what is at the back
            of a cabinet to you, chosen with you for the way your kitchen works.
          </p>
          <p className="caption mt-6 max-w-[360px]">
            Studio visuals for illustration. Exact steel basket widths and
            hardware are confirmed at laser measurement.
          </p>
          <Link href="/finishes" className="link-line mt-6">
            Explore finishes &amp; try the builder
            <ArrowRight size={15} strokeWidth={1.6} />
          </Link>
        </Reveal>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
          {accessories.map((a) => (
            <li key={a.name} className="flex flex-col border-b border-line pb-5">
              <Reveal className="group flex flex-1 flex-col">
                <div className="media media-zoom aspect-[4/5] w-full shrink-0 border border-steel-line bg-steel-tint transition-colors duration-200 group-hover:border-graphite/35">
                  <Photo
                    image={a.image}
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 94vw"
                  />
                </div>
                <h3 className="display h-sm mt-3.5">{a.name}</h3>
                <p className="note mt-1.5 flex-1">{a.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
