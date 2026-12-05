import { site } from "@/data/site";
import {
  ContactDirectLinks,
  ContactStudioList,
  StudioLocationsMap,
} from "./ContactChannels";
import EnquiryForm from "./EnquiryForm";
import Reveal from "./Reveal";

const steps = [
  "You share a few details about your space.",
  "We call or message to understand what you need.",
  "We plan a consultation and prepare a clear quotation.",
];

// Where the whole page has been heading: the largest line after the film, and
// the form straight under it, with the other ways in beside it.
export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <>
      <section
        id="contact"
        data-tone="sand"
        aria-labelledby="contact-title"
        className={`section border-t border-line bg-travertine ${
          standalone ? "pt-[calc(var(--header-height)+var(--space-passage))]" : ""
        }`}
      >
        <div className="shell">
          <Reveal>
            <Heading id="contact-title" className="display h-peak">
              Let&rsquo;s design <em>your space.</em>
            </Heading>
          </Reveal>

          <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-0">
            <Reveal className="lg:col-span-7">
              <EnquiryForm />
            </Reveal>

            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <p className="lede">
                Tell us a little about your project and we will get back to you to
                discuss the next steps. Prefer to chat? WhatsApp is often the
                quickest way to reach us.
              </p>
              {site.replyPromise && (
                <p className="note mt-3 font-medium text-graphite">{site.replyPromise}</p>
              )}

              <ContactDirectLinks />

              <ol className="mt-12 space-y-3">
                {steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[2.5rem_1fr] text-[15px] leading-6">
                    <span className="numeral pt-px">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>

              {/* The two studios, in brief. */}
              <ContactStudioList standalone={standalone} />
            </Reveal>
          </div>
        </div>
      </section>

      {standalone && <StudioLocationsMap />}
    </>
  );
}
