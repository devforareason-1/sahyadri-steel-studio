"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { site } from "@/data/site";
import InstagramIcon from "./InstagramIcon";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const filterLabels: Record<ProjectCategory | "All", string> = {
  All: "All spaces",
  Kitchens: "Kitchens",
  Wardrobes: "Wardrobes",
  Vanities: "Vanities",
  "Full home": "Full home",
};

const layout = [
  { span: "lg:col-span-6", aspect: "aspect-[4/3]" },
  { span: "lg:col-span-6", aspect: "aspect-[4/3]" },
];

function slotFor(index: number, count: number) {
  if (count === 1) return { span: "lg:col-span-7", aspect: "aspect-[4/3]" };
  if (count === 3) return { span: "lg:col-span-4", aspect: "aspect-[4/3]" };
  return layout[index % 2];
}

export default function Projects({ standalone = false }: { standalone?: boolean }) {
  const [catFilter, setCatFilter] = useState<ProjectCategory | "All">("All");
  const [active, setActive] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible =
    catFilter === "All"
      ? projects
      : projects.filter((p) => p.category === catFilter);

  const displayItems = standalone ? visible : visible.slice(0, 4);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  const step = (dir: 1 | -1) => {
    if (!active || displayItems.length === 0) return;
    const idx = displayItems.findIndex((p) => p.slug === active.slug);
    if (idx === -1) return;
    setActive(displayItems[(idx + dir + displayItems.length) % displayItems.length]);
  };

  const activeIndex = active
    ? displayItems.findIndex((p) => p.slug === active.slug)
    : -1;
  const quoteHref = standalone ? "/contact" : "/#contact";

  return (
    <section
      id="projects"
      data-tone="dark"
      aria-labelledby="projects-title"
      className={`section on-dark bg-graphite text-ivory ${
        standalone ? "pt-[calc(var(--header-height)+var(--space-passage))]" : ""
      }`}
    >
      <div className="shell">
        <SectionHeading
          dark
          id="projects-title"
          as={standalone ? "h1" : "h2"}
          title={
            <>
              Design directions to <em>make your own.</em>
            </>
          }
          intro={
            standalone
              ? "Illustrative architectural layouts and finish studies—each customisable to your room dimensions, storage habits, and chosen RAL or glass palette. Verified client installation photographs from Shivamogga and Udupi homes are added here as site shoots are completed."
              : "Illustrative layout directions showing steel, lacquer, and glass proportions ready to adapt drawer by drawer to your home."
          }
        />

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-5 lg:mt-12">
          <div
            role="group"
            aria-label="Filter by space type"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {(["All", ...projectCategories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={catFilter === cat}
                onClick={() => setCatFilter(cat)}
                className={`nav-link inline-flex min-h-11 min-w-11 items-center text-[15px] transition-colors lg:min-h-0 ${
                  catFilter === cat
                    ? "text-ivory"
                    : "text-ivory/60 hover:text-ivory"
                }`}
              >
                {filterLabels[cat]}
              </button>
            ))}
          </div>

          <p className="text-[13px] text-ivory/65" aria-live="polite">
            {standalone
              ? `${displayItems.length} ${displayItems.length === 1 ? "direction" : "directions"} · Illustrative imagery`
              : `${displayItems.length} featured · ${projects.length} directions`}
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {displayItems.map((project, i) => {
            const slot = slotFor(i, displayItems.length);
            return (
              <li key={project.slug} className={`${slot.span} flex flex-col`}>
                <Reveal variant="media" className="flex flex-1 flex-col">
                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    className="group flex flex-1 flex-col border-b border-ivory/12 pb-6 text-left transition-colors duration-200 hover:border-champagne/45"
                  >
                    <span className="sr-only">Inspect options for </span>
                    <span
                      className={`media media-zoom block w-full border border-ivory/15 bg-graphite-soft transition-colors duration-200 group-hover:border-champagne/60 ${slot.aspect}`}
                    >
                      <Photo
                        image={project.image}
                        sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 44vw"
                      />
                    </span>

                    <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] uppercase tracking-[0.08em] text-champagne">
                      <span>{project.label}</span>
                      <span className="text-ivory/40">·</span>
                      <span className="text-ivory/75">{project.spaceType}</span>
                    </span>

                    <span className="display h-md mt-2 flex items-baseline justify-between gap-4 leading-tight transition-colors duration-200 group-hover:text-champagne">
                      <span>{project.title}</span>
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 text-ivory/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne"
                      />
                    </span>

                    <span className="mt-2.5 text-[14px] leading-6 text-ivory/78">
                      {project.summary}
                    </span>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {standalone && (
          <Reveal className="mt-16 border-t border-ivory/15 pt-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[620px]">
                <p className="text-[13px] uppercase tracking-[0.12em] text-champagne">
                  Completed installations archive
                </p>
                <h2 className="display h-md mt-2 text-ivory">
                  Real Shivamogga &amp; Udupi handovers <em>coming to this space.</em>
                </h2>
                <p className="mt-3 text-[15px] leading-7 text-ivory/75">
                  The layouts above show illustrative finish and hardware studies. Verified homeowner installation photographs are added here as studio shoots complete; recent on-site floor and hardware clips can be viewed on our Instagram feed.
                </p>
              </div>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light shrink-0 self-start"
              >
                <InstagramIcon size={16} />
                View {site.instagramHandle}
              </a>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-ivory/15 pt-10">
          <p className="display h-md max-w-[22ch]">
            Seen a direction <em>you like?</em>
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
            <Link href={quoteHref} className="btn btn-primary self-start">
              Book a studio visit
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
            {!standalone && (
              <Link href="/projects" className="link-line">
                Explore all design directions
              </Link>
            )}
          </div>
        </Reveal>
      </div>

      <dialog
        ref={dialog}
        aria-label={active ? active.title : "Design direction viewer"}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setActive(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="on-dark m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 text-ivory backdrop:bg-graphite/95"
      >
        {active && (
          <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[13px] uppercase tracking-[0.16em] text-ivory/65">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(displayItems.length).padStart(2, "0")} · {active.label}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close design direction viewer"
                autoFocus
                className="flex h-11 w-11 items-center justify-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-graphite"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-6 grid flex-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[4/3] w-full bg-graphite-soft lg:col-span-7 lg:h-full lg:max-h-[72vh] lg:aspect-auto">
                <Photo
                  key={active.slug}
                  image={active.image}
                  sizes="(min-width: 1024px) 58vw, 94vw"
                  fit="contain"
                  loading="eager"
                  className="fade-up"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div>
                  <p className="text-[13px] uppercase tracking-[0.16em] text-champagne">
                    {active.category} · Illustrative study
                  </p>
                  <h3 className="display mt-2 text-3xl sm:text-4xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-ivory/80">
                    {active.description}
                  </p>

                  <dl className="mt-6 border-t border-ivory/15">
                    <div className="grid gap-1 border-b border-ivory/15 py-3.5 sm:grid-cols-[8.5rem_1fr]">
                      <dt className="text-[13px] text-ivory/60">Focus</dt>
                      <dd className="text-[14px] text-ivory">{active.spaceType}</dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <p className="text-[13px] uppercase tracking-[0.1em] text-ivory/60">
                      Configurable options
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-[14px] text-ivory/85">
                      {active.options.map((opt) => (
                        <li key={opt} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-champagne" />
                          {opt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-5">
                  <Link
                    href={quoteHref}
                    onClick={() => setActive(null)}
                    className="btn btn-primary btn-sm"
                  >
                    Customise this direction
                    <ArrowRight size={15} strokeWidth={1.6} />
                  </Link>

                  {displayItems.length > 1 && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Previous direction"
                        className="flex h-11 w-11 items-center justify-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-graphite"
                      >
                        <ArrowLeft size={17} strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Next direction"
                        className="flex h-11 w-11 items-center justify-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-graphite"
                      >
                        <ArrowRight size={17} strokeWidth={1.5} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
