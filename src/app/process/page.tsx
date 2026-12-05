import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappUrl } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Design & Build Process",
  description:
    "Typical project timelines, site laser measurement, off-site stainless-steel fabrication, and drawer-by-drawer installation across Shivamogga and Udupi.",
  path: "/process",
});

const timelineStages = [
  {
    window: "Week 1",
    stage: "Consultation & brief",
    detail:
      "Meet in our Shivamogga or Udupi studio—or on site—with rough measurements or a floor plan to map storage, appliances, and budget.",
  },
  {
    window: "Weeks 1 – 2",
    stage: "Site measurement & layout sign-off",
    detail:
      "Once civil, plumbing, and dado wall tiling are complete, we take wall-to-wall laser measurements and lock 2D/3D elevations with you.",
  },
  {
    window: "Weeks 2 – 3",
    stage: "Physical finish & hardware lock",
    detail:
      "Confirm actual RAL lacquer plaques, brushed steel, glass tints, worktops, and Hettich or Häfele accessories before production begins.",
  },
  {
    window: "3 – 4 weeks",
    stage: "Kitchen & wardrobe fabrication",
    detail:
      "Custom stainless-steel carcasses, shutters, and glass frames are precision-built, coated, and fitted with hardware off-site. Full homes run 5 – 7 weeks.",
  },
  {
    window: "3 – 5 days",
    stage: "Installation & handover",
    detail:
      "Clean, dry assembly at your home—typically 3 to 5 days for a kitchen, or 5 to 10 days for multi-room interiors—followed by drawer-by-drawer checks.",
  },
];

const craftPillars = [
  {
    title: "Site measurement after civil readiness",
    text: "We measure only once plastering, flooring, dado tiles, plumbing outlets, and concealed electrical points are finished. Every millimeter of wall out-of-plumb, beam drop, and chimney core cut is recorded so steel modules sit tight without awkward site filler strips.",
  },
  {
    title: "Fabricated in steel off-site, not sawn in your home",
    text: "Because stainless steel cannot be hacked with a hand saw on site, accuracy happens before dispatch. Sheets are precision-bent, reinforced around sink and hob cutouts, powder-coated or PU-finished in controlled booths, and pre-bored for soft-close hardware.",
  },
  {
    title: "Clean installation & drawer-by-drawer check",
    text: "Finished carcasses arrive ready to level and bolt together—leaving behind far less dust or disruption in occupied homes. At handover we test every pull-out, corner carousel, hinge tension, and silicone wet seal with your family before signing off.",
  },
];

export default function ProcessPage() {
  return (
    <main>
      <Process standalone showCta={false} />

      <section
        id="timelines"
        data-tone="stone"
        aria-labelledby="timelines-title"
        className="section border-y border-line bg-ivory-deep"
      >
        <div className="shell">
          <SectionHeading
            id="timelines-title"
            title={
              <>
                Clear <em>timelines,</em> stage by stage.
              </>
            }
            intro="Exact dates depend on scope and civil readiness at your site. Here is how a typical kitchen, wardrobe, or full-home schedule paces out once measurements are confirmed."
          />

          <ol className="mt-12 border border-steel-line bg-steel-tint/85 px-5 sm:px-7 lg:mt-16">
            {timelineStages.map((item, i) => (
              <Reveal
                as="li"
                key={item.stage}
                delay={i * 50}
                className="grid gap-x-8 gap-y-2 border-b border-steel-line py-6 last:border-b-0 lg:grid-cols-[11rem_1fr_1.4fr] lg:items-baseline"
              >
                <span className="numeral text-[14px] font-medium text-champagne-ink [font-variant-numeric:tabular-nums]">
                  {item.window}
                </span>
                <h3 className="display h-sm">{item.stage}</h3>
                <p className="note">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="craft"
        data-tone="light"
        aria-labelledby="craft-title"
        className="section bg-ivory"
      >
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-5">
            <h2 id="craft-title" className="display h-lg">
              Measurement, steel <em>fabrication</em> &amp; installation.
            </h2>
            <p className="lede mt-6 max-w-[440px]">
              Precision steel joinery shifts the hard work from noisy on-site carpentry to controlled off-site fabrication.
            </p>
          </Reveal>

          <ol className="border-t border-steel-line lg:col-span-6 lg:col-start-7">
            {craftPillars.map((pillar, i) => (
              <Reveal
                as="li"
                key={pillar.title}
                delay={i * 70}
                className="grid grid-cols-[2.75rem_1fr] border-b border-steel-line py-7"
              >
                <span className="numeral pt-2 text-steel-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display h-sm">{pillar.title}</h3>
                  <p className="note mt-2.5">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        data-tone="sand"
        aria-labelledby="process-cta-title"
        className="section-tight border-t border-line bg-travertine"
      >
        <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <h2 id="process-cta-title" className="display h-lg">
            Planning around a <em>handover date?</em>
          </h2>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
            <Link href="/contact" className="btn btn-primary self-start">
              Book a studio visit
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line"
            >
              <WhatsAppIcon size={15} />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
