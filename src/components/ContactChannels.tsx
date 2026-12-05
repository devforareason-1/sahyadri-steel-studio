"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { locations, site, telLink, whatsappLink, whatsappUrl } from "@/data/site";
import { buildFinishWhatsappMessage } from "@/lib/finish";
import DeferredMapEmbed from "./DeferredMapEmbed";
import { useFinish } from "./FinishContext";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

export function ContactDirectLinks() {
  const { pick, hasCustomized } = useFinish();
  const href = hasCustomized
    ? whatsappLink(buildFinishWhatsappMessage(pick))
    : whatsappUrl;

  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
      >
        <WhatsAppIcon size={17} />
        {site.whatsappDisplay}
      </a>
      {site.phone && (
        <a href={telLink(site.phone)} className="btn btn-outline">
          <Phone size={15} />
          Call
        </a>
      )}
      {site.email && (
        <a href={`mailto:${site.email}`} className="btn btn-outline">
          <Mail size={15} />
          Email
        </a>
      )}
    </div>
  );
}

export function ContactStudioList({ standalone = false }: { standalone?: boolean }) {
  const { pick, hasCustomized } = useFinish();

  return (
    <div id="studios" className="mt-12">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
        {locations.map((loc) => {
          const message = hasCustomized
            ? buildFinishWhatsappMessage(pick, loc.city)
            : `Hello Sahyadri Steel Studio, I would like to enquire about a project with your ${loc.city} studio.`;

          return (
            <div key={loc.slug} className="min-w-0">
              <h3 className="display h-md">{loc.city}</h3>
              {(loc.address || loc.hours) && (
                <p className="note mt-2 break-words">
                  {loc.address}
                  {loc.address && loc.hours && <br />}
                  {loc.hours}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href={whatsappLink(message, loc.whatsapp || undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line"
                >
                  <WhatsAppIcon size={14} />
                  {loc.whatsapp ? "WhatsApp" : "WhatsApp · main line"}
                </a>
                {loc.phone && (
                  <a href={telLink(loc.phone)} className="link-line">
                    <Phone size={14} />
                    Call
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!standalone && (
        <Link href="/contact#studios-map" className="link-line mt-7">
          <MapPin size={15} strokeWidth={1.6} />
          Studio hours &amp; map
        </Link>
      )}
    </div>
  );
}

export function StudioLocationsMap() {
  const { pick, hasCustomized } = useFinish();

  return (
    <section
      id="studios-map"
      data-tone="stone"
      aria-labelledby="studios-map-title"
      className="section border-t border-line bg-ivory-deep"
    >
      <div className="shell">
        <Reveal>
          <h2 id="studios-map-title" className="display h-lg">
            Shivamogga &amp; Udupi <em>studios.</em>
          </h2>
          <p className="lede mt-6 max-w-[620px]">
            Visit us in person to inspect real stainless-steel carcasses, Hettich and Häfele hardware, RAL colour plaques, and stone surfaces under natural light.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {locations.map((loc, i) => {
            const message = hasCustomized
              ? buildFinishWhatsappMessage(pick, loc.city)
              : `Hello Sahyadri Steel Studio, I would like to book a visit to your ${loc.city} studio.`;
            const mapSrc =
              loc.mapEmbed ||
              (loc.mapUrl
                ? `https://www.google.com/maps?q=${encodeURIComponent(
                    `Sahyadri Steel Studio ${loc.city}`
                  )}&output=embed`
                : "");
            const phones = loc.phone
              .split("/")
              .map((p) => p.trim())
              .filter(Boolean);

            return (
              <Reveal
                key={loc.slug}
                delay={i * 80}
                className="flex min-w-0 flex-col border-t border-steel-line pt-8 lg:col-span-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="display h-md">{loc.city} studio</h3>
                  <span className="numeral text-[13px] text-steel-ink [font-variant-numeric:tabular-nums]">
                    {loc.coordinates}
                  </span>
                </div>

                <p className="note mt-3 max-w-[540px]">{loc.welcome}</p>

                <dl className="mt-8 border border-steel-line bg-steel-tint/85 px-4 sm:px-5">
                  <div className="grid grid-cols-1 gap-1 border-b border-steel-line py-3.5 text-[14px] sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                    <dt className="caption self-baseline text-steel-ink">Address</dt>
                    <dd className="min-w-0 break-words text-graphite">
                      {loc.address ||
                        "Coastal studio & on-site consultations by appointment across Udupi, Manipal and Kundapura."}
                    </dd>
                  </div>
                  <div className={`grid grid-cols-1 gap-1 py-3.5 text-[14px] sm:grid-cols-[6.5rem_1fr] sm:gap-4 ${phones.length > 0 ? "border-b border-steel-line" : ""}`}>
                    <dt className="caption self-baseline text-steel-ink">Hours</dt>
                    <dd className="text-graphite">{loc.hours || "By appointment"}</dd>
                  </div>
                  {phones.length > 0 && (
                    <div className="grid grid-cols-1 gap-1 py-3.5 text-[14px] sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                      <dt className="caption self-baseline text-steel-ink">Phone</dt>
                      <dd className="flex flex-wrap gap-x-4 gap-y-2 text-graphite">
                        {phones.map((phone) => (
                          <a
                            key={phone}
                            href={telLink(phone)}
                            className="inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 hover:decoration-graphite sm:min-h-0"
                          >
                            {phone}
                          </a>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a
                    href={whatsappLink(message, loc.whatsapp || undefined)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line"
                  >
                    <WhatsAppIcon size={15} />
                    WhatsApp {loc.city}
                  </a>
                  {loc.mapUrl && (
                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line"
                    >
                      Open in Google Maps
                      <ArrowUpRight size={15} strokeWidth={1.6} />
                    </a>
                  )}
                </div>

                <div className="mt-auto pt-8">
                  <DeferredMapEmbed
                    title={`Map of the Sahyadri Steel Studio ${loc.city} studio`}
                    src={mapSrc}
                    mapUrl={loc.mapUrl}
                    city={loc.city}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
