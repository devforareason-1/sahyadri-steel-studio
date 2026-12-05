"use client";

import { usePathname } from "next/navigation";
import { locations, showFooterMap } from "@/data/site";
import DeferredMapEmbed from "./DeferredMapEmbed";

// Keep the footer map on the homepage so secondary routes stay focused on
// their own task and /contact never duplicates its dedicated studio map block.
export default function FooterMap() {
  const pathname = usePathname();
  if (!showFooterMap || pathname !== "/") return null;

  return (
    <>
      {locations
        .filter((l) => l.mapUrl)
        .map((loc) => (
          <div key={loc.slug} className="mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-ivory/65">
                Find our {loc.city} studio
              </p>
              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-[15px] underline underline-offset-4 hover:text-ivory"
              >
                Open in Google Maps
              </a>
            </div>
            <DeferredMapEmbed
              title={`Map of the Sahyadri Steel Studio ${loc.city} studio`}
              src={
                loc.mapEmbed ||
                `https://www.google.com/maps?q=${encodeURIComponent(
                  `Sahyadri Steel Studio ${loc.city}`
                )}&output=embed`
              }
              mapUrl={loc.mapUrl}
              city={loc.city}
              dark
              className="mt-2"
            />
          </div>
        ))}
    </>
  );
}
