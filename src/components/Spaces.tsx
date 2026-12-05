import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import Photo from "./Photo";
import Reveal from "./Reveal";

// The rooms: kitchens first and large, then wardrobes, bathrooms and whole
// homes in a smaller row. One image ratio throughout, so the plates read as
// one set. When the kitchen lines are named, they take the large plate.
// Each photograph is named for a view transition: following it, the picture
// carries into the hero of its room's page.
export default function Spaces() {
  const [lead, ...rest] = services;

  return (
    <section id="spaces" aria-labelledby="spaces-title" className="section border-b border-line">
      <div className="shell">
        <h2 id="spaces-title" className="display h-lg max-w-[18ch]">
          The rooms we design.
        </h2>

        <Link
          href={`/services/${lead.slug}`}
          className="group mt-12 grid gap-x-12 gap-y-6 border-b border-line pb-10 lg:mt-16 lg:grid-cols-12 lg:items-end"
        >
          <Reveal variant="media" className="media media-zoom aspect-[3/2] lg:col-span-8">
            <ViewTransition name={`room-${lead.slug}`}>
              <div className="absolute inset-0">
                <Photo image={lead.image} sizes="(max-width: 1024px) 94vw, 62vw" />
              </div>
            </ViewTransition>
          </Reveal>
            <div className="lg:col-span-4">
              <span className="numeral text-steel-ink">{lead.number}</span>
              <h3 className="display h-md mt-2 transition-colors duration-200 group-hover:text-champagne-ink">
                {lead.title}
              </h3>
              <p className="note mt-3 max-w-[42ch]">{lead.summary}</p>
              <span className="link-line mt-6">
                See the kitchens
                <ArrowRight aria-hidden="true" size={15} strokeWidth={1.6} />
              </span>
            </div>
        </Link>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-3">
          {rest.map((s) => (
            <li key={s.slug} className="flex">
              <Link href={`/services/${s.slug}`} className="group flex w-full flex-col">
                <Reveal variant="media" className="media media-zoom aspect-[3/2]">
                  <ViewTransition name={`room-${s.slug}`}>
                    <div className="absolute inset-0">
                      <Photo image={s.image} sizes="(max-width: 640px) 94vw, 30vw" />
                    </div>
                  </ViewTransition>
                </Reveal>
                <span className="numeral mt-5 text-steel-ink">{s.number}</span>
                <h3 className="display h-sm mt-1.5 flex items-baseline justify-between gap-3 transition-colors duration-200 group-hover:text-champagne-ink">
                  {s.title}
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.4}
                    className="shrink-0 self-center text-champagne-ink transition-transform duration-200 group-hover:translate-x-1"
                  />
                </h3>
                <p className="note mt-2">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
