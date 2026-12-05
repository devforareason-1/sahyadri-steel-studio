import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import Photo from "./Photo";

// The home page's arrival: one statement on the cream ground and one tall
// photograph of the idea itself, a coloured front opening onto steel. The
// photograph is revealed by a single vertical wipe (.hero-wipe); nothing
// else moves. Rendered on the server, so the headline is the first paint.
//
// After the photo shoot this becomes a full-bleed photograph or film of a
// real Sahyadri kitchen (direction 1 in the audit); the words stay.
export default function Hero() {
  return (
    <section data-hero aria-labelledby="hero-title" className="border-b border-line">
      <div className="shell grid items-end gap-x-[clamp(32px,5vw,96px)] gap-y-10 pb-[clamp(40px,6vw,88px)] pt-[calc(var(--header-height)+clamp(32px,5vw,72px))] lg:min-h-svh lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="self-center">
          <h1 id="hero-title" className="display h-peak max-w-[9ch]">
            Steel, made <em>warm.</em>
          </h1>
          <p className="lede mt-[clamp(20px,2.4vw,36px)] max-w-[44ch]">
            A women-led design studio for kitchens, wardrobes and bathrooms in
            Shivamogga and Udupi. Every cabinet is built in stainless steel and
            finished in the colour you choose.
          </p>
          <Link href="/contact" className="link-line mt-[clamp(28px,3vw,44px)]">
            Visit the studio
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <figure className="w-full max-w-[560px] justify-self-end max-lg:max-w-none">
          <div className="media hero-wipe aspect-[4/5]">
            <Photo
              image={images.heroPortrait}
              sizes="(max-width: 1023px) 100vw, 40vw"
              priority
            />
          </div>
          <figcaption className="caption mt-3 text-muted">Colour outside. Steel inside.</figcaption>
        </figure>
      </div>
    </section>
  );
}
