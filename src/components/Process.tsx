import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    title: "Consultation",
    time: "Week 1",
    text: "We meet at a studio or at your home, measure the space and talk through how your household cooks, stores and lives.",
  },
  {
    title: "Design",
    time: "Weeks 1 – 2",
    text: "A layout drawn around your space and routines, refined with you until every drawer and shelf earns its place.",
  },
  {
    title: "Finishes",
    time: "Weeks 2 – 3",
    text: "Fronts, surfaces and hardware chosen from physical samples, so you see and touch the palette before it is made.",
  },
  {
    title: "Made in steel",
    time: "3 – 4 weeks",
    text: "Carcasses and fittings are built in stainless steel to the agreed drawings, with nothing left to chance on site.",
  },
  {
    title: "Installation",
    time: "3 – 5 days",
    text: "Fitted, aligned and checked drawer by drawer, then handed over clean and ready to use.",
  },
];

// How a project runs, measured off along one dimension line from the first
// conversation to handover, with how long each stage takes (the detail is on
// /process). On phones the line becomes a rule above each step.
export default function Process({
  standalone = false,
  showCta = true,
}: {
  standalone?: boolean;
  showCta?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className={`section ${
        standalone ? "pt-[calc(var(--header-height)+var(--space-passage))]" : ""
      }`}
    >
      <div className="shell">
        <Reveal>
          <Heading id="process-title" className="display h-lg">
            How a room comes together.
          </Heading>
        </Reveal>

        <ol className="mt-12 grid gap-y-8 lg:mt-16 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true" className="dim text-steel-line-strong" />
              <div className="mt-5 grid grid-cols-[2.5rem_1fr] lg:block lg:pr-8">
                <span className="numeral text-steel-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:mt-5">
                  <h3 className="display h-sm">{step.title}</h3>
                  <p className="caption mt-1 font-medium text-steel-ink">{step.time}</p>
                  <p className="note mt-2">{step.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {showCta && (
          <div className="mt-14">
            {standalone ? (
              <Link href="/contact" className="btn btn-primary">
                Book a studio visit
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            ) : (
              <Link href="/process" className="link-line">
                Each stage in detail
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
