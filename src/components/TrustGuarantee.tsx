import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { trustAssurances } from "@/data/content";
import Reveal from "./Reveal";

export default function TrustGuarantee({
  tone = "stone",
  eyebrow = "Built to inspect & keep",
  heading = (
    <>
      Steel specs, <em>after-sales care</em> &amp; studio samples.
    </>
  ),
}: {
  tone?: "light" | "stone" | "dark";
  eyebrow?: string;
  heading?: React.ReactNode;
}) {
  const isDark = tone === "dark";
  const bg =
    tone === "dark"
      ? "on-dark bg-graphite text-ivory"
      : tone === "stone"
        ? "bg-ivory-deep text-graphite"
        : "bg-ivory text-graphite";
  const borderClass = isDark ? "border-ivory/20" : "border-steel-line";
  const topBorder = isDark ? "border-t border-ivory/15" : "border-t border-line";

  return (
    <section
      data-tone={tone}
      aria-label="Material specification, warranty and studio visit assurance"
      className={`section-tight ${topBorder} ${bg}`}
    >
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-[720px]">
            <p className={`eyebrow ${isDark ? "text-champagne" : "text-champagne-ink"}`}>
              {eyebrow}
            </p>
            <h2 className="display h-md mt-3">{heading}</h2>
          </div>
          <Link href="/contact#studios-map" className="link-line shrink-0">
            <MapPin size={15} strokeWidth={1.6} />
            Book a studio visit
            <ArrowRight size={15} strokeWidth={1.6} />
          </Link>
        </Reveal>

        <ol className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-10">
          {trustAssurances.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 60}
              className={`border-t pt-6 ${borderClass}`}
            >
              <span className={`numeral ${isDark ? "" : "text-steel-ink"}`}>{item.number}</span>
              <h3 className="display h-sm mt-3">{item.title}</h3>
              <p className="note mt-2.5">{item.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
