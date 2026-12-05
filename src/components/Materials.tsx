"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  colourFinishes,
  effectFinishes,
  finishBackground,
  finishRange,
  hardwareFinishes,
  worktopFinishes,
} from "@/data/content";
import { whatsappLink } from "@/data/site";
import {
  buildFinishWhatsappMessage,
  finishPresets,
  type KitchenFinish,
} from "@/lib/finish";
import { useFinish } from "./FinishContext";
import KitchenPreview from "./KitchenPreview";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";

type Pick = KitchenFinish;
const presets = finishPresets;

const catalogue = [
  {
    key: "colours",
    label: "Solid colours",
    range: finishRange.colours,
    noun: "shades",
    note: "Powder-coat or PU lacquer on steel, in high gloss or matt, matched to the RAL colour you choose.",
    finishes: colourFinishes,
    grid: "grid-cols-4 sm:grid-cols-6 lg:grid-cols-9",
    aspect: "aspect-square",
  },
  {
    key: "effects",
    label: "Stone, steel & glass",
    range: finishRange.effects,
    noun: "stone, steel and glass finishes",
    note: "Marble, concrete, brushed stainless steel and glass shutters for fronts, worktops and cladding.",
    finishes: effectFinishes,
    grid: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-8",
    aspect: "aspect-square",
  },
] as const;

type Tab = (typeof catalogue)[number]["key"];

/* ── Swatch controls ───────────────────────────────────────────────── */

function Swatch({
  name,
  group,
  label,
  checked,
  background,
  onSelect,
  textured = false,
}: {
  name: string;
  group: string;
  label: string;
  checked: boolean;
  background: string;
  onSelect: () => void;
  // Stone, concrete, steel and glass can't be read in a small round chip:
  // they get a larger square with the name under it.
  textured?: boolean;
}) {
  return (
    <label className={`relative cursor-pointer ${textured ? "w-16" : ""}`}>
      <input
        type="radio"
        name={group}
        value={name}
        checked={checked}
        onChange={onSelect}
        onClick={onSelect}
        className="peer sr-only"
      />
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        title={label}
        className={`flex items-center justify-center ${textured ? "h-16 w-16" : "h-11 w-11 rounded-full"} transition-[transform,box-shadow,outline-color] duration-200 ease-[var(--ease-out)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-champagne-ink ${
          checked
            ? "ring-2 ring-graphite ring-offset-2 ring-offset-steel-tint"
            : "ring-1 ring-inset ring-black/15 hover:scale-105 hover:ring-black/40"
        }`}
        style={{ background }}
      >
        {checked && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-steel-line bg-ivory-deep/95 text-graphite shadow-xs">
            <Check size={12} strokeWidth={2.3} />
          </span>
        )}
      </span>
      {textured && (
        <span aria-hidden="true" className="mt-1.5 block text-[12px] leading-tight text-graphite/85">
          {label}
        </span>
      )}
    </label>
  );
}

const legend = "text-[13px] font-medium tracking-[0.01em] text-graphite";

function isSamePreset(a: KitchenFinish, b: KitchenFinish) {
  return (
    a.fronts.id === b.fronts.id &&
    a.worktop.id === b.worktop.id &&
    a.hardware.id === b.hardware.id &&
    (a.fronts.kind !== "colour" || a.gloss === b.gloss)
  );
}

// The kitchens page shows the finish builder alone; /finishes carries the
// whole library (`library`) above it.
export default function Materials({
  library = false,
  standalone = false,
}: {
  library?: boolean;
  standalone?: boolean;
}) {
  const { pick, hasCustomized, setPick, updatePick } = useFinish();
  const [tabOverride, setTabOverride] = useState<Tab | null>(null);
  const defaultTab =
    catalogue.find((c) => c.finishes.some((f) => f.id === pick.fronts.id))?.key ??
    "colours";
  const tab = tabOverride ?? defaultTab;
  const set = (next: Partial<Pick>) => updatePick(next);
  const frontOptions = catalogue.find((c) => c.key === tab)!.finishes;
  const quoteHref = "/contact";

  return (
    <section
      id="finishes"
      data-tone="stone"
      aria-labelledby="materials-title"
      className={`section bg-ivory-deep ${
        standalone ? "pt-[calc(var(--header-height)+var(--space-passage))]" : ""
      }`}
    >
      <div className="shell">
        <SectionHeading
          id="materials-title"
          as={standalone ? "h1" : "h2"}
          title={
            <>
              Steel at the core. <em>The finish is yours.</em>
            </>
          }
          intro={
            library
              ? "Every cabinet is built on a stainless-steel core; the fronts, worktop and hardware are chosen with you. Select any finish below to preview it on the kitchen, then see the physical samples in our studios."
              : "Every cabinet is built on a stainless-steel core; the fronts, worktop and hardware are chosen with you. Try a combination here, then see the physical samples in the studio."
          }
        />

        {/* The library, in three collections */}
        {library && <div className="mt-12 space-y-14 lg:mt-16">
          {catalogue.map((group) => (
            <Reveal key={group.key}>
              <div className="grid gap-x-10 gap-y-2 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <h3 className="display h-md">
                    {group.range ? (
                      <>
                        {group.range} {group.noun}
                      </>
                    ) : (
                      group.label
                    )}
                  </h3>
                  <p className="note mt-2 max-w-[680px]">{group.note}</p>
                </div>
                <p className="caption">
                  {group.finishes.length} shown here
                  {group.range ? ` · all ${group.range} in the studio` : " · more in the studio"}
                </p>
              </div>
                <ul className={`mt-5 grid gap-[4px] border border-steel-line bg-steel-tint/70 p-2 ${group.grid}`}>
                {group.finishes.map((f) => {
                  const selected = pick.fronts.id === f.id;
                  return (
                    <li key={f.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        aria-label={`Select ${f.name}${f.code ? ` (${f.code})` : ""} as cabinet front`}
                        onClick={() => {
                          set({ fronts: f });
                          setTabOverride(null);
                        }}
                        className="group block w-full text-left"
                      >
                        <span
                          className={`relative block ${group.aspect} transition-[transform,box-shadow,opacity] duration-200 ease-[var(--ease-out)] ${
                            selected
                              ? "ring-2 ring-graphite ring-offset-2 ring-offset-steel-tint"
                              : "ring-1 ring-inset ring-black/10 group-hover:opacity-95 group-hover:ring-black/30"
                          }`}
                          style={{ background: finishBackground(f) }}
                        >
                          {selected && (
                            <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full border border-steel-line bg-ivory-deep/95 text-graphite shadow-xs">
                              <Check size={12} strokeWidth={2.3} />
                            </span>
                          )}
                        </span>
                        <span className={`mt-2 block text-[13px] leading-tight ${selected ? "font-semibold text-graphite" : "text-graphite/85"}`}>
                          {f.name}
                        </span>
                        {f.code && <span className="caption block text-steel-ink [font-variant-numeric:tabular-nums]">{f.code}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>}

        {/* Try a combination. On phones the preview pins under the header
            while the choices scroll beneath it, so every change shows. */}
        <div className={`${library ? "mt-20" : "mt-12 lg:mt-16"} grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}>
          <Reveal className="sticky top-(--header-height) z-10 -mx-(--gutter) border-b border-steel-line bg-ivory-deep px-(--gutter) py-2.5 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
            <p className={legend}>Your combination</p>
            <div className="mt-3 border border-steel-line bg-steel-tint p-2 sm:p-2.5 lg:mt-4" aria-live="polite">
              <KitchenPreview pick={pick} />
              <div className="mt-3 border-t border-steel-line pt-3">
                <p className="text-[15px] leading-snug text-graphite lg:text-[1.0625rem]">
                  {pick.fronts.name}
                  {pick.fronts.kind === "colour" && (pick.gloss ? " gloss" : " matt")} fronts,{" "}
                  {pick.worktop.name.toLowerCase()} worktop, {pick.hardware.name.toLowerCase()} handles
                </p>
                <p className="caption mt-1 text-steel-ink [font-variant-numeric:tabular-nums]">
                  {pick.fronts.family}
                  {pick.fronts.code ? ` · ${pick.fronts.code}` : ""}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-9">
            <div>
              <p className={legend}>Start from a palette</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {presets.map((p) => {
                  const active = hasCustomized && isSamePreset(pick, p.pick);
                  return (
                    <button
                      key={p.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setPick(p.pick);
                        setTabOverride(null);
                      }}
                      className={`flex min-h-11 items-center gap-2 border px-3 text-[13px] transition-[border-color,background-color,box-shadow] duration-200 ${
                        active
                          ? "border-graphite bg-steel-tint font-medium text-graphite shadow-[inset_0_0_0_1px_var(--graphite)]"
                          : "border-steel-line-strong bg-ivory-deep/50 hover:border-graphite hover:bg-steel-tint/60"
                      }`}
                    >
                      <span className="flex">
                        {[finishBackground(p.pick.fronts), finishBackground(p.pick.worktop), p.pick.hardware.bar].map((bg, i) => (
                          <span key={i} className="-ml-1 h-4 w-4 rounded-full border border-ivory-deep first:ml-0" style={{ background: bg }} />
                        ))}
                      </span>
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <fieldset>
              <legend className={legend}>
                Cabinet fronts
                <span className="ml-3 font-normal text-steel-ink [font-variant-numeric:tabular-nums]">
                  {pick.fronts.code ? `${pick.fronts.name} (${pick.fronts.code})` : pick.fronts.name}
                </span>
              </legend>
              <div role="group" aria-label="Collection" className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                {catalogue.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    aria-pressed={tab === c.key}
                    onClick={() => setTabOverride(c.key)}
                    className={`nav-link min-h-11 text-[14px] transition-colors duration-200 ${
                      tab === c.key ? "font-medium text-graphite" : "text-muted hover:text-graphite"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-3 border border-steel-line bg-steel-tint/80 p-3.5 sm:p-4">
                {frontOptions.map((f) => (
                  <Swatch
                    key={f.id}
                    name={f.id}
                    group="finish-fronts"
                    label={f.code ? `${f.name}, ${f.code}` : f.name}
                    checked={pick.fronts.id === f.id}
                    background={finishBackground(f)}
                    onSelect={() => set({ fronts: f })}
                    textured={f.kind !== "colour"}
                  />
                ))}
              </div>
            </fieldset>

            {pick.fronts.kind === "colour" && (
              <fieldset>
                <legend className={legend}>Sheen</legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {[
                    { label: "High gloss", value: true },
                    { label: "Matt", value: false },
                  ].map((o) => (
                    <label key={o.label} className="cursor-pointer">
                      <input
                        type="radio"
                        name="finish-sheen"
                        checked={pick.gloss === o.value}
                        onChange={() => set({ gloss: o.value })}
                        onClick={() => set({ gloss: o.value })}
                        className="peer sr-only"
                      />
                      <span className="inline-flex min-h-11 items-center border border-steel-line-strong bg-steel-tint/50 px-4 text-[13px] transition-colors duration-200 hover:border-graphite peer-checked:border-graphite peer-checked:bg-graphite peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-champagne-ink">
                        {o.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset>
              <legend className={legend}>
                Worktop & backsplash
                <span className="ml-3 font-normal text-steel-ink">{pick.worktop.name}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-3 border border-steel-line bg-steel-tint/80 p-3.5 sm:p-4">
                {worktopFinishes.map((f) => (
                  <Swatch
                    key={f.id}
                    name={f.id}
                    group="finish-worktop"
                    label={f.name}
                    checked={pick.worktop.id === f.id}
                    background={finishBackground(f)}
                    onSelect={() => set({ worktop: f })}
                    textured
                  />
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className={legend}>
                Handles
                <span className="ml-3 font-normal text-steel-ink">{pick.hardware.name}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-3 border border-steel-line bg-steel-tint/80 p-3.5 sm:p-4">
                {hardwareFinishes.map((h) => (
                  <Swatch
                    key={h.id}
                    name={h.id}
                    group="finish-hardware"
                    label={h.name}
                    checked={pick.hardware.id === h.id}
                    background={h.bar}
                    onSelect={() => set({ hardware: h })}
                  />
                ))}
              </div>
            </fieldset>

            <div className="border-t border-steel-line pt-6">
              <p className="caption">
                The kitchen is a photograph with each finish applied by computer, for
                illustration. Colours are
                standard RAL references and textures are photographs of each
                material, so both vary from screen to screen and are not
                guaranteed stock. Every finish is confirmed against physical
                samples during your consultation.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-5">
                <Link
                  href={`${quoteHref}?project=${encodeURIComponent("Stainless-steel kitchen")}`}
                  className="btn btn-primary self-start"
                >
                  Book a studio visit
                  <ArrowRight size={16} strokeWidth={1.6} />
                </Link>
                <a
                  href={whatsappLink(buildFinishWhatsappMessage(pick))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line"
                >
                  <WhatsAppIcon size={15} />
                  Ask on WhatsApp
                </a>
                {!library && (
                  <Link href="/finishes" className="link-line">
                    See the full finish library
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
