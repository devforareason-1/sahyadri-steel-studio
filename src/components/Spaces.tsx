import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

// Four core studio spaces laid out in an aligned 2-column grid with matching
// 4:3 plates so row edges, titles, and action links stay level across viewports.
export default function Spaces() {
  return (
    <section
      id="spaces"
      data-tone="light"
      aria-labelledby="spaces-title"
      className="section scroll-mt-24 bg-ivory pt-(--space-passage)!"
    >
      <div className="shell">
        <SectionHeading
          id="spaces-title"
          title={
            <>
              Four rooms, <em>one way of working.</em>
            </>
          }
          intro="Each is designed to your space and routines, finished to your taste, and built in stainless steel."
        />

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:gap-y-16">
          {services.map((s) => (
            <Reveal as="li" key={s.slug} className="flex">
              <Link
                href={`/services/${s.slug}`}
                className="group flex w-full flex-col border-b border-line pb-8 transition-colors duration-200 hover:border-graphite/55"
              >
                <div className="media media-zoom aspect-[4/3] w-full shrink-0 border border-line bg-travertine transition-colors duration-200 group-hover:border-graphite/35">
                  <Photo
                    image={s.image}
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 44vw"
                  />
                </div>
                <span className="numeral mt-5 text-[13px] text-steel-ink">{s.number}</span>
                <h3 className="display h-md mt-2 flex items-baseline justify-between gap-3 transition-colors duration-200 group-hover:text-champagne-ink">
                  <span>{s.title}</span>
                  <ArrowRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.4}
                    className="shrink-0 self-center text-champagne-ink transition-transform duration-200 group-hover:translate-x-1.5"
                  />
                </h3>
                <p className="note mt-3 flex-1 max-w-[500px]">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-graphite transition-colors duration-200 group-hover:text-champagne-ink">
                  Explore {s.title.toLowerCase()}
                  <ArrowRight
                    aria-hidden="true"
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}