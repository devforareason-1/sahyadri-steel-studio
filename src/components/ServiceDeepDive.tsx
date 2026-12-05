"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import type { Service } from "@/data/services";
import Photo from "./Photo";
import Reveal from "./Reveal";

export function ServiceSpecsAndModules({ service }: { service: Service }) {
  return (
    <>
      <section
        data-tone="stone"
        aria-labelledby="specs-title"
        className="section-tight border-y border-line bg-ivory-deep"
      >
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-4 lg:pr-8">
            <p className="eyebrow text-champagne-ink">Hardware &amp; structure</p>
            <h2 id="specs-title" className="display h-md mt-3">
              What goes <em>inside.</em>
            </h2>
            <p className="note mt-4">
              Every unit is fabricated in 304-grade stainless steel with branded
              soft-close fittings, moisture-sealed joints, and after-sales support
              from our Shivamogga and Udupi teams.
            </p>
            <Link href="/contact#studios-map" className="link-line mt-6">
              <MapPin size={15} strokeWidth={1.6} />
              Inspect steel samples in studio
            </Link>
          </Reveal>

          <dl className="border border-steel-line bg-steel-tint/85 px-5 sm:px-7 lg:col-span-7 lg:col-start-6">
            {service.specs.map((spec, i) => (
              <Reveal
                as="div"
                key={spec.label}
                delay={i * 50}
                className="grid gap-x-8 gap-y-1 border-b border-steel-line py-5 last:border-b-0 sm:grid-cols-[13rem_1fr]"
              >
                <dt className="text-[13px] font-medium uppercase tracking-[0.06em] text-steel-ink">
                  {spec.label}
                </dt>
                <dd className="text-[15px] leading-6 text-graphite [font-variant-numeric:tabular-nums]">
                  {spec.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {service.modules && service.modules.length > 0 && service.modulesTitle && (
        <section
          aria-labelledby="modules-title"
          data-tone="light"
          className="section bg-ivory"
        >
          <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-0">
            <Reveal className="lg:sticky lg:top-[calc(var(--header-height)+32px)] lg:col-span-4 lg:self-start lg:pr-10">
              <h2 id="modules-title" className="display h-lg">
                {service.modulesTitle.lead}{" "}
                <em>{service.modulesTitle.emphasis}</em>
              </h2>
              <p className="lede mt-6 max-w-[440px]">
                {service.modulesTitle.intro}
              </p>
              <Link href="/finishes" className="link-line mt-6">
                Explore finishes &amp; try the builder
                <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </Reveal>

            <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-8">
              {service.modules.map((m, i) => (
                <li key={m.title} className="flex flex-col border-b border-line pb-6">
                  <Reveal delay={i * 50} className="group flex flex-1 flex-col">
                    <div className="media media-zoom aspect-[4/3] w-full shrink-0 border border-steel-line bg-steel-tint transition-colors duration-200 group-hover:border-graphite/35">
                      <Photo
                        image={m.image}
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 94vw"
                      />
                    </div>
                    <p className="caption mt-4 uppercase tracking-[0.08em] text-steel-ink">
                      {m.subtitle}
                    </p>
                    <h3 className="display h-sm mt-1">{m.title}</h3>
                    <p className="note mt-2 flex-1">{m.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

export function ServiceUseCasesAndFaqs({
  service,
  tone = "stone",
}: {
  service: Service;
  tone?: "light" | "stone";
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const bg = tone === "stone" ? "bg-ivory-deep" : "bg-ivory";

  return (
    <section
      data-tone={tone}
      aria-labelledby="use-cases-title"
      className={`section border-t border-line ${bg}`}
    >
      <div className="shell space-y-20">
        <div>
          <Reveal className="max-w-[760px]">
            <p className="eyebrow text-champagne-ink">Where it proves itself</p>
            <h2 id="use-cases-title" className="display h-md mt-3">
              Real situations in <em>Karnataka homes.</em>
            </h2>
          </Reveal>

          <ol className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-10">
            {service.useCases.map((u, i) => (
              <Reveal
                as="li"
                key={u.title}
                delay={i * 60}
                className="border-t border-line pt-6"
              >
                <p className="caption uppercase tracking-[0.08em] text-champagne-ink">
                  {u.context}
                </p>
                <h3 className="display h-sm mt-2">{u.title}</h3>
                <p className="note mt-3">{u.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="grid gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-4 lg:pr-8">
            <p className="eyebrow text-champagne-ink">Common questions</p>
            <h2 className="display h-md mt-3">
              Details buyers ask <em>before ordering.</em>
            </h2>
            <p className="note mt-4">
              Still weighing wall conditions, finish samples, or timelines? Share a
              photo on WhatsApp or visit our Shivamogga or Udupi studio.
            </p>
          </Reveal>

          <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
            {service.faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <li key={faq.question} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="display text-[1.3rem] leading-snug text-graphite">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={`mt-1.5 shrink-0 text-muted transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-graphite" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="note pb-6 pr-8">{faq.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
