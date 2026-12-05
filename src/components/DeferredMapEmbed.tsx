"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, LoaderCircle, MapPin } from "lucide-react";

// Defers loading the heavy Google Maps iframe until the visitor scrolls near
// it or clicks "Load interactive map", with loading & error fallback states.
export default function DeferredMapEmbed({
  title,
  src,
  mapUrl,
  city,
  dark = false,
  className = "",
}: {
  title: string;
  src: string;
  mapUrl?: string;
  city: string;
  dark?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [frameError, setFrameError] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || loaded || !src) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loaded, src]);

  useEffect(() => {
    if (!loaded || frameReady || frameError) return;
    const timer = setTimeout(() => {
      setFrameError(true);
    }, 10_000);
    return () => clearTimeout(timer);
  }, [loaded, frameReady, frameError]);

  const borderClass = dark ? "border-ivory/25" : "border-line-strong";
  const panelClass = dark
    ? "bg-graphite-soft/60 text-ivory"
    : "bg-travertine/55 text-graphite";
  const mutedClass = dark ? "text-ivory/70" : "text-muted";

  return (
    <div
      ref={containerRef}
      className={`relative h-72 w-full overflow-hidden border sm:h-80 ${borderClass} ${className}`}
    >
      {loaded && src && !frameError ? (
        <>
          {!frameReady && (
            <div
              className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 px-6 text-center ${panelClass}`}
            >
              <LoaderCircle
                size={20}
                className={`animate-spin ${dark ? "text-champagne" : "text-champagne-ink"}`}
              />
              <p className="text-[14px]">Loading {city} studio map…</p>
            </div>
          )}
          <iframe
            title={title}
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setFrameReady(true)}
            onError={() => setFrameError(true)}
            className="h-full w-full border-0"
          />
        </>
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center ${panelClass}`}
        >
          <MapPin
            size={22}
            strokeWidth={1.5}
            aria-hidden="true"
            className={dark ? "text-champagne" : "text-champagne-ink"}
          />
          <div>
            <p className="font-serif text-xl">{city} studio map</p>
            <p className={`mt-1 max-w-[34ch] text-[13px] ${mutedClass}`}>
              {frameError
                ? "Interactive map preview could not load here."
                : src
                  ? "Loads automatically as you scroll, or open now."
                  : "Coastal studio & on-site consultations by appointment."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {src && (
              <button
                type="button"
                onClick={() => {
                  setFrameError(false);
                  setFrameReady(false);
                  setLoaded(true);
                }}
                className={`btn btn-sm ${
                  dark ? "btn-outline-light" : "btn-outline"
                }`}
              >
                {frameError ? "Retry map embed" : "Load interactive map"}
              </button>
            )}
            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line text-[14px]"
              >
                Open in Google Maps
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
