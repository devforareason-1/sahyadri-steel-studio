"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink, whatsappUrl } from "@/data/site";
import { buildFinishWhatsappMessage } from "@/lib/finish";
import { useFinish } from "./FinishContext";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const { pick, hasCustomized } = useFinish();
  const [nearBlockedZone, setNearBlockedZone] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  // Stay out of the way on the first screen, beside the enquiry form, and over
  // the footer where direct WhatsApp links and map controls sit.
  useEffect(() => {
    const hasHero = Boolean(document.querySelector("[data-hero]"));
    const onScroll = () =>
      setPastHero(!hasHero || window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [
      document.getElementById("contact"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    const visibleTargets = new Set<Element>();
    const observer =
      targets.length > 0
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) visibleTargets.add(entry.target);
                else visibleTargets.delete(entry.target);
              }
              setNearBlockedZone(visibleTargets.size > 0);
            },
            { threshold: 0.05 }
          )
        : null;
    targets.forEach((t) => observer?.observe(t));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      setNearBlockedZone(false);
    };
  }, [pathname]);

  const hidden = nearBlockedZone || !pastHero;
  const href = hasCustomized
    ? whatsappLink(buildFinishWhatsappMessage(pick))
    : whatsappUrl;

  return (
    <aside aria-label="WhatsApp">
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={hidden ? -1 : undefined}
      className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-12 items-center gap-3 border border-champagne/60 bg-graphite pl-3 pr-3 text-ivory transition-[opacity,transform,background-color] duration-500 hover:bg-walnut md:bottom-6 md:right-6 md:pr-6 ${
        hidden ? "pointer-events-none translate-y-6 opacity-0" : ""
      }`}
    >
      <span className="text-champagne"><WhatsAppIcon size={22} /></span>
      <span className="hidden text-[13px] font-medium md:inline">
        Chat with us
      </span>
    </a>
    </aside>
  );
}
