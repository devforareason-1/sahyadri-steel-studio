import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Materials from "@/components/Materials";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrustGuarantee from "@/components/TrustGuarantee";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Finish Library & Builder",
  description:
    "Browse solid RAL colours, stone, brushed stainless steel, and glass finish options, preview kitchen combinations, and read finish care notes.",
  path: "/finishes",
});

const careNotes = [
  {
    surface: "Powder-coated & PU-lacquered steel fronts",
    subtitle: "Solid RAL colours · High gloss & matt",
    care: "Wipe daily with a damp microfibre cloth and mild dish soap, then dry with a soft towel so water marks do not settle. Skip abrasive scrubbers, steel wool, bleach, or solvent thinners.",
  },
  {
    surface: "Brushed stainless & stone-effect fronts",
    subtitle: "Metallic & textured steel surfaces",
    care: "Clean with warm soapy water along the direction of the steel brush lines. Unlike timber or veneer, stainless steel fronts never need oiling, polishing, or re-varnishing through the monsoon.",
  },
  {
    surface: "Marble, concrete & stone worktops",
    subtitle: "Statuario, Nero, Travertine & concrete finishes",
    care: "Wipe cooking spills promptly with pH-neutral cleaner and warm water. Always rest hot pressure cookers or iron skillets on a trivet and use a chopping board rather than cutting straight onto the counter.",
  },
  {
    surface: "Fluted & grey-tinted glass shutters",
    subtitle: "Glass in slim stainless-steel frames",
    care: "Mist an alcohol-free glass cleaner onto a lint-free cloth rather than spraying directly near hinges or gaskets. Run a dry brush or cloth lightly down fluted grooves from time to time.",
  },
];

export default function FinishesPage() {
  return (
    <main>
      <Materials library standalone />

      <section
        id="care"
        data-tone="light"
        aria-labelledby="care-title"
        className="section bg-ivory"
      >
        <div className="shell">
          <SectionHeading
            id="care-title"
            title={
              <>
                Living with the <em>finishes.</em>
              </>
            }
            intro="Stainless steel at the core leaves nothing to swell or peel in coastal or Malnad damp. Simple everyday care keeps the outer surfaces looking crisp for years."
          />

          <ol className="mt-12 grid gap-x-10 gap-y-0 border-t border-steel-line lg:mt-16 lg:grid-cols-2">
            {careNotes.map((item, i) => (
              <Reveal
                as="li"
                key={item.surface}
                delay={i * 60}
                className="grid grid-cols-[2.75rem_1fr] border-b border-steel-line py-7"
              >
                <span className="numeral pt-1 text-steel-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display h-sm">{item.surface}</h3>
                  <p className="caption mt-1 text-steel-ink">{item.subtitle}</p>
                  <p className="note mt-3">{item.care}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-steel-line pt-8">
            <p className="note max-w-[540px]">
              Want to compare real paint plaques, stone samples, and fluted glass under natural light? Bring your floor plan or rough sizes to our Shivamogga or Udupi studio.
            </p>
            <Link href="/contact" className="btn btn-primary shrink-0 self-start">
              Book a Sample Visit
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      <TrustGuarantee tone="stone" />
    </main>
  );
}
