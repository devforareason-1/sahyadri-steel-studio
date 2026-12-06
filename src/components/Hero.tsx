"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  animate,
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { images } from "@/data/images";
import Photo from "./Photo";

// How long the lighting film runs, in seconds.
const FILM_LENGTH = 8;

// The loading screen plays for at least LOADER_MIN after the page starts
// loading (long enough for its drawing to finish and light), and never longer
// than LOADER_MAX (so a slow photo can't hold the page), in milliseconds.
const LOADER_MIN = 2600;
const LOADER_MAX = 3000;
const LOADER_FADE = 700;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function watchReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const FILM_NOTE = "sahyadri-film-played";
function filmPlayed() {
  try {
    return sessionStorage.getItem(FILM_NOTE) !== null;
  } catch {
    return false;
  }
}
function noteFilmPlayed() {
  try {
    sessionStorage.setItem(FILM_NOTE, "1");
  } catch {
    // Ignore storage errors
  }
}

const LAMP_LEFT = "24%";
const LAMP_MIDDLE = "49.5%";
const LAMP_RIGHT = "75%";
const LAMP_TOP = "30%";

function Subtitle() {
  return (
    <p className="max-w-[38ch] text-[clamp(1.05rem,1.55vw,1.3rem)] leading-snug text-ivory [text-shadow:0_2px_6px_rgb(0_0_0/0.85),0_0_22px_rgb(0_0_0/0.65)]">
      Stainless-steel kitchens, wardrobes and vanities that won&rsquo;t swell, warp or
      rot in the monsoon.
      <span className="mt-1.5 block text-[0.86em] text-ivory/90">
        A women-led design studio in Shivamogga and Udupi.
      </span>
    </p>
  );
}

function Actions() {
  return (
    <div className="relative z-10 mt-auto flex w-full max-w-[640px] flex-wrap items-center justify-center gap-3.5 pt-6 sm:gap-4 sm:pt-8">
      <Link href="/contact" className="btn btn-primary whitespace-nowrap">
        Book a studio visit
        <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
      </Link>
      <Link
        href="/finishes"
        className="btn whitespace-nowrap border-ivory/35 bg-[#2b211b]/85 font-semibold text-ivory backdrop-blur-sm hover:border-ivory/70 hover:bg-[#2b211b]"
      >
        Try finish builder
      </Link>
    </div>
  );
}

const noSubscribe = () => () => {};

// The loading screen: a kitchen drawn in hairlines, the way the studio first
// draws yours (floor, tall units, wall cabinets, island, three pendants on
// their cords), then the pendants light, middle first, as they do in the film
// it hands over to. A caption walks through the studio's three verbs. Pure CSS
// (globals.css, .hero-loader), so it runs from the first paint, before
// JavaScript. Hero lifts it once the photo is in, after LOADER_MIN. Hidden by
// CSS for a visitor who has seen the film this session, prefers reduced
// motion or has no JavaScript.
const PENDANTS = [220, 320, 420];

function Line({ d, at }: { d: string; at: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      vectorEffect="non-scaling-stroke"
      className="hero-loader-line"
      style={{ animationDelay: `${at}ms` }}
    />
  );
}

function Loader({ ref }: { ref: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} data-state="on" aria-hidden="true" className="hero-loader bg-[#2b211b] text-ivory">
      <div className="hero-loader-scene flex w-[min(720px,84vw)] flex-col items-center">
        <svg viewBox="0 0 640 360" className="w-full overflow-visible" fill="none">
          <defs>
            <radialGradient id="loader-glow">
              <stop offset="0" stopColor="rgb(255 190 115)" stopOpacity="0.55" />
              <stop offset="1" stopColor="rgb(255 190 115)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* The light, behind the lines: pools under each shade, then the counter. */}
          {PENDANTS.map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={176}
              r={84}
              fill="url(#loader-glow)"
              className="hero-loader-glow"
              style={{ animationDelay: `${i === 1 ? 1500 : 1650}ms` }}
            />
          ))}
          <ellipse cx={320} cy={246} rx={230} ry={34} fill="url(#loader-glow)" className="hero-loader-glow" style={{ animationDelay: "1800ms" }} />

          <g stroke="currentColor" strokeWidth={1} className="hero-loader-lines">
            {/* Floor */}
            <Line d="M20 340 H620" at={0} />
            {/* Tall units */}
            <Line d="M40 340 V70 H90 V340 M65 200 V220" at={150} />
            <Line d="M600 340 V70 H550 V340 M575 200 V220" at={250} />
            {/* Wall cabinets */}
            <Line d="M90 70 H550 V140 H90 Z" at={350} />
            <Line d="M205 70 V140 M320 70 V140 M435 70 V140" at={500} />
            {/* Island: counter, body, drawers */}
            <Line d="M150 240 H490 V254 H150 Z" at={650} />
            <Line d="M165 254 V340 M475 254 V340 M268 254 V340 M372 254 V340" at={800} />
            <Line d="M188 268 H246 M290 268 H350 M394 268 H452" at={950} />
            {/* Pendants: cords, then shades */}
            {PENDANTS.map((x, i) => (
              <Line key={`c${x}`} d={`M${x} 0 V152`} at={1000 + i * 80} />
            ))}
            {PENDANTS.map((x, i) => (
              <path
                key={`s${x}`}
                d={`M${x - 16} 176 L${x - 8} 152 H${x + 8} L${x + 16} 176 Z`}
                pathLength={1}
                vectorEffect="non-scaling-stroke"
                className="hero-loader-line hero-loader-shade"
                style={{ animationDelay: `${1150 + i * 80}ms, ${i === 1 ? 1500 : 1650}ms` }}
              />
            ))}
          </g>
        </svg>

        <p className="relative mt-10 h-4 w-full text-center text-[11px] font-medium uppercase tracking-[0.42em] text-ivory/75 sm:text-[12px]">
          <span className="hero-loader-word" style={{ animationDelay: "100ms" }}>Measured</span>
          <span className="hero-loader-word" style={{ animationDelay: "800ms" }}>Designed</span>
          <span className="hero-loader-word hero-loader-word-last" style={{ animationDelay: "1500ms" }}>Built in steel</span>
        </p>
      </div>
    </div>
  );
}

function Name({ className = "" }: { className?: string }) {
  return (
    <h1 id="hero-title" data-hero-name className={`flex flex-col items-center leading-none ${className}`}>
      <span className="font-serif text-[clamp(2.5rem,6.5vw,5.25rem)] font-light uppercase [text-shadow:0_4px_28px_rgb(0_0_0/0.65),0_0_60px_rgb(255_226_180/0.22)]">
        Sahyadri
      </span>{" "}
      <span aria-hidden="true" className="steel-rule my-[clamp(10px,1.2vw,18px)] w-full" />
      <span className="text-[clamp(13px,1.25vw,16px)] font-semibold uppercase tracking-[0.54em] text-ivory [text-shadow:0_2px_6px_rgb(0_0_0/0.92),0_0_20px_rgb(0_0_0/0.75)]">
        Steel Studio
      </span>
    </h1>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute left-1/2 top-1/2 aspect-[3/2] w-[max(100vw,150svh)] -translate-x-1/2 -translate-y-1/2">
      {children}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(#2b211b_1%,transparent_16%,transparent_84%,#2b211b_99%),linear-gradient(90deg,rgb(43_33_27/0.6),transparent_16%,transparent_76%,rgb(43_33_27/0.92)_93%)]"
      />
    </div>
  );
}

function Kitchen({ priority = false }: { priority?: boolean }) {
  return (
    <div className="absolute inset-0">
      <Photo
        image={images.kitchenIsland}
        sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
        quality={80}
        priority={priority}
        loading={priority ? undefined : "eager"}
      />
    </div>
  );
}

function Lamp({ left, opacity }: { left: string; opacity?: MotionValue<number> }) {
  return (
    <motion.div
      data-late
      aria-hidden="true"
      style={{ left, top: LAMP_TOP, opacity }}
      className="absolute aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_176_92/0.6),transparent)] mix-blend-screen"
    />
  );
}

function CounterGlow({ opacity }: { opacity?: MotionValue<number> }) {
  return (
    <motion.div
      data-late
      aria-hidden="true"
      style={{ opacity }}
      className="absolute inset-x-0 top-[52%] h-[42%] bg-[radial-gradient(ellipse_closest-side,rgb(255_190_115/0.32),transparent)] mix-blend-screen"
    />
  );
}

function Scrim({ opacity }: { opacity?: MotionValue<number> }) {
  return (
    <motion.div
      data-late
      aria-hidden="true"
      style={{ opacity }}
      className="absolute inset-0 bg-[radial-gradient(ellipse_90%_42%_at_50%_46%,rgb(43_33_27/0.62),transparent)]"
    />
  );
}

// The film fills the whole screen, under the fixed header: the name and
// subtitle sit in the middle, the two buttons near the bottom edge.
const STAGE_LAYOUT =
  "flex flex-col items-center justify-between px-[var(--gutter)] pt-[calc(var(--header-height)+clamp(44px,6svh,56px))] pb-[clamp(28px,4.5svh,44px)]";
const WORDS_LAYOUT =
  "relative my-auto flex flex-col items-center text-center";
const COPY_LAYOUT = "mt-5 flex flex-col items-center sm:mt-6";

function StillHero() {
  return (
    <section
      data-hero
      data-tone="dark"
      aria-labelledby="hero-title"
      className={`on-dark relative h-svh min-h-[560px] overflow-hidden bg-[#2b211b] text-ivory ${STAGE_LAYOUT}`}
    >
      <Frame>
        <Kitchen priority />
        <Lamp left={LAMP_LEFT} />
        <Lamp left={LAMP_MIDDLE} />
        <Lamp left={LAMP_RIGHT} />
        <CounterGlow />
      </Frame>
      <Scrim />
      <div className={WORDS_LAYOUT}>
        <Name className="tracking-[0.2em]" />
        <div className={COPY_LAYOUT}>
          <Subtitle />
        </div>
      </div>
      <Actions />
    </section>
  );
}

export default function Hero() {
  const reduce = useSyncExternalStore(
    watchReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
  const stage = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  // Only a first visit this session has a film to load for. Read during render
  // so a client-side return to the home page never flashes the loader.
  const showLoader = useSyncExternalStore(noSubscribe, () => !filmPlayed(), () => true);
  const hurryRef = useRef<(() => void) | null>(null);
  const p = useMotionValue(0);

  useEffect(() => {
    const photo = stage.current?.querySelector<HTMLImageElement>("[data-lit] img");
    const loader = loaderRef.current;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));

    // Fade the loading screen, then take it out of the way entirely.
    let lifted = false;
    const liftLoader = () => {
      if (lifted || !loader) return;
      lifted = true;
      loader.dataset.state = "leaving";
      later(() => (loader.dataset.state = "off"), LOADER_FADE);
    };

    if (reduce || !stage.current) {
      if (loader) loader.dataset.state = "off";
      p.set(1);
      return;
    }
    if (filmPlayed() || window.scrollY > 0) {
      if (loader) loader.dataset.state = "off";
      noteFilmPlayed();
      p.set(1);
      delete document.documentElement.dataset.filmSeen;
      return;
    }

    let film: ReturnType<typeof animate> | undefined;
    let cancelled = false;
    const roll = () => {
      if (film) return;
      film = animate(p, 1, { duration: FILM_LENGTH, ease: "linear" });
    };
    // The photo (and the name's font) are in: lift the loader and start the
    // film with the fade, so the dark room is never seen standing still.
    const reveal = () => {
      if (cancelled || lifted) return;
      liftLoader();
      roll();
    };
    const hurry = () => {
      liftLoader();
      film?.stop();
      film = animate(p, 1, { duration: 0.5, ease: "easeOut" });
    };

    hurryRef.current = hurry;
    const photoReady = new Promise<void>((done) => {
      if (!photo || photo.complete) return done();
      photo.addEventListener("load", () => done(), { once: true });
      photo.addEventListener("error", () => done(), { once: true });
    });
    const fontsReady = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
    const minimum = new Promise<void>((done) => later(done, Math.max(0, LOADER_MIN - performance.now())));
    Promise.all([photoReady, fontsReady, minimum]).then(reveal);
    later(reveal, Math.max(0, LOADER_MAX - performance.now()));

    window.addEventListener("scroll", hurry, { once: true, passive: true });
    window.addEventListener("keydown", hurry, { once: true });

    return () => {
      cancelled = true;
      hurryRef.current = null;
      film?.stop();
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", hurry);
      window.removeEventListener("keydown", hurry);
    };
  }, [p, reduce]);

  useMotionValueEvent(p, "change", (v) => {
    if (v > 0) noteFilmPlayed();
  });

  const middleOn = useTransform(p, [0.02, 0.12], [0, 1]);
  const sidesOn = useTransform(p, [0.1, 0.2], [0, 1]);
  const middleReach = useTransform(p, [0.02, 0.42], [0, 110]);
  const sidesReach = useTransform(p, [0.1, 0.45], [0, 110]);
  const pools = useMotionTemplate`radial-gradient(ellipse ${middleReach}% calc(${middleReach}% * 1.55) at ${LAMP_MIDDLE} ${LAMP_TOP}, #000 0%, #000 35%, transparent 100%), radial-gradient(ellipse ${sidesReach}% calc(${sidesReach}% * 1.55) at ${LAMP_LEFT} ${LAMP_TOP}, #000 0%, #000 35%, transparent 100%), radial-gradient(ellipse ${sidesReach}% calc(${sidesReach}% * 1.55) at ${LAMP_RIGHT} ${LAMP_TOP}, #000 0%, #000 35%, transparent 100%)`;
  const counterOn = useTransform(p, [0.08, 0.35], [0, 1]);
  const scrimOn = useTransform(p, [0.1, 0.3], [0, 1]);
  const photoScale = useTransform(p, [0, 1], [1.06, 1]);

  const nameSpacing = useTransform(p, [0.08, 0.32], [0.55, 0.2]);
  const nameLetters = useMotionTemplate`${nameSpacing}em`;
  const nameBlur = useTransform(p, [0.08, 0.3], [10, 0]);
  const nameFilter = useMotionTemplate`blur(${nameBlur}px)`;
  const nameOpacity = useTransform(p, [0.08, 0.28], [0, 1]);

  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, (v) => v * 0.28);
  const wordsLeave = useTransform(scrollY, [0, 360], [1, 0]);
  const wordsY = useTransform(scrollY, (v) => v * -0.1);
  const skipVisibility = useTransform(p, (v) => (v < 0.95 ? "visible" : "hidden"));

  if (reduce) return <StillHero />;

  return (
    <section
      data-hero
      data-tone="dark"
      aria-labelledby="hero-title"
      className="hero-scene on-dark relative bg-[#2b211b] text-ivory"
    >
      {showLoader && <Loader ref={loaderRef} />}
      <div
        ref={stage}
        data-hero-stage
        className={`relative h-svh min-h-[560px] overflow-hidden ${STAGE_LAYOUT}`}
      >
        <motion.div style={{ scale: photoScale, y: photoY }} className="absolute inset-0">
          <Frame>
            <div className="absolute inset-0 brightness-[0.4]">
              <Kitchen priority />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-[rgb(43_33_27/0.88)]" />

            <motion.div
              data-lit
              style={{ maskImage: pools, WebkitMaskImage: pools }}
              className="absolute inset-0 brightness-[1.04] saturate-[1.1] sepia-[0.24]"
            >
              <Kitchen priority />
              <div aria-hidden="true" className="absolute inset-0 bg-[rgb(255_160_80/0.12)] mix-blend-soft-light" />
            </motion.div>

            <Lamp left={LAMP_MIDDLE} opacity={middleOn} />
            <Lamp left={LAMP_LEFT} opacity={sidesOn} />
            <Lamp left={LAMP_RIGHT} opacity={sidesOn} />
            <CounterGlow opacity={counterOn} />
          </Frame>
        </motion.div>

        <Scrim opacity={scrimOn} />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_80vmax_55vmax_at_50%_50%,transparent_55%,rgb(43_33_27/0.6)_100%)]"
        />

        <motion.div
          data-late
          style={{ opacity: wordsLeave, y: wordsY }}
          className={WORDS_LAYOUT}
        >
          <motion.div
            data-late
            style={{ opacity: nameOpacity, letterSpacing: nameLetters, filter: nameFilter }}
          >
            <Name />
          </motion.div>
          <div className={COPY_LAYOUT}>
            <Subtitle />
          </div>
        </motion.div>

        <motion.div
          data-late
          style={{ opacity: wordsLeave }}
          className="relative z-10 mt-auto flex w-full justify-center"
        >
          <Actions />
        </motion.div>

        <motion.button
          type="button"
          onClick={() => hurryRef.current?.()}
          style={{ visibility: skipVisibility }}
          className="hero-skip absolute right-[var(--gutter)] top-[calc(var(--header-height)+10px)] inline-flex min-h-11 items-center text-[13px] text-ivory/85 underline underline-offset-4 hover:text-ivory"
        >
          Skip intro
        </motion.button>
      </div>
    </section>
  );
}