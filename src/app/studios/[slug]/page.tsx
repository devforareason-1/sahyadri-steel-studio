import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import DeferredMapEmbed from "@/components/DeferredMapEmbed";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { services } from "@/data/services";
import { locations, telLink, whatsappLink } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { serializeJsonLd, studioJsonLd } from "@/lib/structured-data";

// One page per studio, so each city can be found on its own ("steel kitchens
// in Udupi") and a visitor sees that studio's address, hours and map.

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((loc) => ({ slug: loc.slug }));
}

type Props = { params: Promise<{ slug: string }> };

// Shown until a studio's street address is shared (data/site.ts).
const addressToCome = (city: string) =>
  city === "Udupi"
    ? "Coastal studio & on-site consultations by appointment across Udupi, Manipal and Kundapura."
    : "Consultations by appointment.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = locations.find((l) => l.slug === slug);
  if (!loc) return {};
  return pageMetadata({
    title: `Steel Kitchens & Interiors in ${loc.city}`,
    description: `Visit Sahyadri Steel Studio in ${loc.city}, ${loc.region}: stainless-steel kitchens, glass-and-steel wardrobes and vanities, designed with you and finished in the colour you choose.`,
    path: `/studios/${loc.slug}`,
  });
}

export default async function StudioPage({ params }: Props) {
  const { slug } = await params;
  const loc = locations.find((l) => l.slug === slug);
  if (!loc) notFound();

  const phones = loc.phone
    .split("/")
    .map((p) => p.trim())
    .filter(Boolean);
  const visitMessage = `Hello Sahyadri Steel Studio, I would like to book a visit to your ${loc.city} studio.`;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(studioJsonLd(loc, true)) }}
      />

      <section
        aria-labelledby="studio-title"
        className="section border-b border-line pt-[calc(var(--header-height)+var(--space-passage))]"
      >
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-6">
            <p className="numeral text-steel-ink">{loc.coordinates}</p>
            <h1 id="studio-title" className="display h-xl mt-4">
              {loc.city} studio
            </h1>
            <p className="lede mt-6 max-w-[48ch]">{loc.welcome}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?studio=${encodeURIComponent(loc.city)}`}
                className="btn btn-primary"
              >
                Book a visit
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(visitMessage, loc.whatsapp || undefined)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <WhatsAppIcon size={17} />
                Plan on WhatsApp
              </a>
            </div>
          </div>

          <dl className="self-end border-t border-steel-line-strong text-[15px] lg:col-span-5 lg:col-start-8">
            <div className="grid gap-1 border-b border-steel-line-strong py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="caption text-steel-ink">Address</dt>
              <dd className="break-words">{loc.address || addressToCome(loc.city)}</dd>
            </div>
            <div className="grid gap-1 border-b border-steel-line-strong py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="caption text-steel-ink">Hours</dt>
              <dd>{loc.hours || "By appointment"}</dd>
            </div>
            {phones.length > 0 && (
              <div className="grid gap-1 border-b border-steel-line-strong py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                <dt className="caption text-steel-ink">Phone</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-2">
                  {phones.map((p) => (
                    <a key={p} href={telLink(p)} className="underline underline-offset-4">
                      {p}
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {loc.mapEmbed && (
        <section aria-label={`Map of the ${loc.city} studio`} className="section-tight border-b border-line">
          <div className="shell">
            <DeferredMapEmbed
              title={`Map of the Sahyadri Steel Studio ${loc.city} studio`}
              src={loc.mapEmbed}
              mapUrl={loc.mapUrl}
              city={loc.city}
            />
          </div>
        </section>
      )}

      <section aria-labelledby="studio-rooms-title" className="section">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-5">
            <h2 id="studio-rooms-title" className="display h-lg">
              What we design in {loc.city}.
            </h2>
            <p className="lede mt-6 max-w-[44ch]">
              At the studio you can open real stainless-steel cabinets, try
              Hettich and Häfele hardware, and see RAL colour plaques and stone
              surfaces in daylight.
            </p>
          </div>
          <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-baseline justify-between gap-6 py-5"
                >
                  <span>
                    <span className="display h-sm block transition-colors group-hover:text-champagne-ink">
                      {s.title}
                    </span>
                    <span className="note mt-1 block">{s.summary}</span>
                  </span>
                  <ArrowRight
                    size={18}
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="shrink-0 self-center text-champagne-ink transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
