import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";
import {
  ContactDirectLinks,
  ContactStudioList,
  StudioLocationsMap,
} from "./ContactChannels";
import EnquiryForm from "./EnquiryForm";
import Reveal from "./Reveal";

const steps = [
  "You choose a studio and a day.",
  "We call to confirm a time that suits you.",
  "At the studio we walk through your room, the steel and the finishes, and then prepare a clear quotation.",
];

// The home page ends with an invitation to visit: the two studios and two
// ways in, booking or WhatsApp. The full form lives on /contact.
function Visit() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="contact-title" className="display h-lg">
              Visit the studio.
            </h2>
          </Reveal>
          <p className="lede mt-6 max-w-[44ch]">
            Open the drawers, feel the steel and hold the finishes in daylight.
            Tell us a day that suits you, or start the conversation on
            WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Book a studio visit
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon size={17} />
              Plan on WhatsApp
            </a>
          </div>
          {site.replyPromise && <p className="note mt-5">{site.replyPromise}</p>}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactStudioList />
        </div>
      </div>
    </section>
  );
}

// /contact: the form, with the other ways in beside it.
export default function Contact({ standalone = false }: { standalone?: boolean }) {
  if (!standalone) return <Visit />;
  const Heading = "h1";
  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="section pt-[calc(var(--header-height)+var(--space-passage))]"
      >
        <div className="shell">
          <Reveal>
            <Heading id="contact-title" className="display h-peak">
              Book a <em>studio visit.</em>
            </Heading>
          </Reveal>

          <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-0">
            <Reveal className="lg:col-span-7">
              <EnquiryForm />
            </Reveal>

            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <p className="lede">
                Tell us what you are planning and a day that suits you. Prefer to
                talk first? WhatsApp is often the quickest way to reach us.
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

              <p className="note mt-8">
                Already have drawings or a site plan? Send them on WhatsApp and
                we can prepare a quote before you visit.
              </p>

              {/* The two studios, in brief. Their names are h3s, so the
                  list gets a heading of its own for the page's outline. */}
              <h2 className="sr-only">Our studios</h2>
              <ContactStudioList standalone />
            </Reveal>
          </div>
        </div>
      </section>

      {standalone && <StudioLocationsMap />}
    </>
  );
}
