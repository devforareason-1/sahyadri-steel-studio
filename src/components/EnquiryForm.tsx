"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  ImagePlus,
  LoaderCircle,
  X,
} from "lucide-react";
import { locations, site, whatsappLink } from "@/data/site";
import { isValidEmail, isValidPhone, normalisePhone } from "@/lib/enquiry";
import { formatFinishBlock, formatFinishLines } from "@/lib/finish";
import { useFinish } from "./FinishContext";
import WhatsAppIcon from "./WhatsAppIcon";

export const projectTypes = [
  "Stainless-steel kitchen",
  "Kitchen accessories only",
  "Glass & steel wardrobe",
  "Vanity unit",
  "Full-home interiors",
  "Not sure yet",
];

// A first visit is booked by day, not by hour: the studios are open Monday
// to Saturday (data/site.ts), and the team confirms a time by phone. The next
// two weeks of open days are worked out in the visitor's browser, so a
// statically built page never offers a day that has passed.
const ANY_DAY = "Any open day";
const OPEN_DAYS_AHEAD = 12;
const NO_DAYS: string[] = [];
let openDaysKey = "";
let openDaysCache: string[] = NO_DAYS;
function upcomingOpenDays() {
  const today = new Date();
  const key = today.toDateString();
  if (key !== openDaysKey) {
    const days: string[] = [];
    const d = new Date(today);
    while (days.length < OPEN_DAYS_AHEAD) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() === 0) continue; // closed on Sundays
      days.push(
        d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })
      );
    }
    openDaysKey = key;
    openDaysCache = days;
  }
  return openDaysCache;
}
const noSubscribe = () => () => {};

const NOT_SURE = "Not sure yet";
const SEPARATOR = ", ";
const splitProjects = (value: string) => (value ? value.split(SEPARATOR) : []);

const MAX_FILES = 3;
const MAX_FILE_MB = 5;

type Values = {
  name: string;
  phone: string;
  email: string;
  studio: string;
  project: string;
  preferredDay: string;
  notes: string;
};
type Field = keyof Values | "files";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "handoff" | "error";

const empty: Values = {
  name: "",
  phone: "",
  email: "",
  studio: "",
  project: "",
  preferredDay: "",
  notes: "",
};

function validate(v: Values, files: File[]): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!isValidPhone(v.phone))
    e.phone = "Enter a valid mobile number: 10 digits, or with a + country code.";
  if (!isValidEmail(v.email))
    e.email = "Enter a valid email address, or leave this field blank.";
  if (!v.studio) e.studio = "Choose the studio nearest to you.";
  if (!v.project) e.project = "Select at least one type of project.";
  if (!v.preferredDay) e.preferredDay = "Choose a day to visit, or any open day.";
  if (files.length > MAX_FILES) e.files = `Please attach up to ${MAX_FILES} images.`;
  else if (files.some((f) => !f.type.startsWith("image/")))
    e.files = "Reference files must be images (JPG, PNG, HEIC or WebP).";
  else if (files.some((f) => f.size > MAX_FILE_MB * 1024 * 1024))
    e.files = `Each image must be smaller than ${MAX_FILE_MB} MB.`;
  return e;
}

function summary(v: Values, finishText?: string) {
  const details = [
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() && `Email: ${v.email.trim()}`,
    `Preferred studio: ${v.studio}`,
    `Planning: ${v.project}`,
    v.preferredDay && `Preferred visit day: ${v.preferredDay}`,
    finishText && `Selected finishes:\n${finishText}`,
    v.notes.trim() && `Notes: ${v.notes.trim()}`,
  ].filter(Boolean);
  return `Hello Sahyadri Steel Studio, I would like to book a studio visit.\n\n${details.join("\n")}`;
}

const label = "block text-[13px] font-medium text-graphite";
const input =
  "mt-2 min-h-11 w-full border-0 border-b border-line-strong bg-transparent px-0 py-2 text-base outline-none transition-colors placeholder:text-muted focus:border-graphite aria-[invalid=true]:border-error";
const chip =
  "inline-flex min-h-11 items-center border border-line-strong px-3.5 text-[14px] transition-colors hover:border-graphite peer-checked:border-graphite peer-checked:bg-graphite peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-champagne-ink";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-[13px] text-error">
      <CircleAlert size={14} className="mt-[3px] shrink-0" />
      {message}
    </p>
  );
}

export default function EnquiryForm() {
  const { pick, hasCustomized, clearCustomized } = useFinish();
  const [values, setValues] = useState<Values>(empty);
  const [projectEdited, setProjectEdited] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [deliveredVia, setDeliveredVia] = useState<string[]>([]);
  const [sentName, setSentName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // A link from elsewhere on the site can choose the project or studio
  // (/contact?project=Stainless-steel%20kitchen&studio=Udupi). It is read
  // during render as a default, so nothing is copied into state.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const linkedProject = projectTypes.find((p) => p === params.get("project")) ?? "";
  const linkedStudio = locations.find((l) => l.city === params.get("studio"))?.city ?? "";

  const finishText = hasCustomized ? formatFinishBlock(pick) : "";
  const chosenProject = projectEdited ? values.project : values.project || linkedProject;
  const effectiveProject =
    projectEdited || !hasCustomized
      ? chosenProject
      : chosenProject && chosenProject !== NOT_SURE
        ? chosenProject
        : "Stainless-steel kitchen";
  const effectiveValues: Values = {
    ...values,
    studio: values.studio || linkedStudio,
    project: effectiveProject,
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-enquiry-project], [data-enquiry-studio]"
      );
      if (!link) return;
      const { enquiryProject, enquiryStudio } = link.dataset;
      if (enquiryProject) setProjectEdited(true);
      setValues((v) => ({
        ...v,
        ...(enquiryProject && { project: enquiryProject }),
        ...(enquiryStudio && { studio: enquiryStudio }),
      }));
      setStatus((s) => (s === "sent" || s === "handoff" ? "idle" : s));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "handoff") statusRef.current?.focus();
  }, [status]);

  const openDays = useSyncExternalStore(noSubscribe, upcomingOpenDays, () => NO_DAYS);



  const set = (field: keyof Values, value: string) => {
    const next = { ...effectiveValues, [field]: value };
    setValues(next);
    setStatus((s) => (s === "error" ? "idle" : s));
    if (touched[field]) setErrors(validate(next, files));
  };

  const toggleProject = (p: string) => {
    setProjectEdited(true);
    const current = splitProjects(effectiveProject);
    const next = current.includes(p)
      ? current.filter((x) => x !== p)
      : p === NOT_SURE
        ? [p]
        : [...current.filter((x) => x !== NOT_SURE), p];
    const joined = projectTypes.filter((x) => next.includes(x)).join(SEPARATOR);
    const nextValues = { ...effectiveValues, project: joined };
    setValues(nextValues);
    setStatus((s) => (s === "error" ? "idle" : s));
    if (touched.project) setErrors(validate(nextValues, files));
  };

  const blur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(effectiveValues, files));
  };

  const errorFor = (field: Field) => (touched[field] ? errors[field] : undefined);

  const a11y = (field: Field) => ({
    "aria-invalid": Boolean(errorFor(field)),
    "aria-describedby": errorFor(field) ? `err-${field}` : undefined,
  });

  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files, ...Array.from(list)];
    setFiles(next);
    setTouched((t) => ({ ...t, files: true }));
    setErrors(validate(effectiveValues, next));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(effectiveValues, files);
    setErrors(found);
    setTouched({
      name: true,
      phone: true,
      email: true,
      studio: true,
      project: true,
      preferredDay: true,
      files: true,
    });

    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${first}"]`)
        ?.focus();
      return;
    }

    const trap = new FormData(e.currentTarget).get("website");
    if (trap) {
      setStatus("sent");
      return;
    }

    setSentName(values.name.trim().split(" ")[0]);
    setSubmitMessage("");
    setStatus("sending");

    const combinedNotes = [
      finishText ? `Selected finishes:\n${finishText}` : "",
      values.notes.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");

    const fields = {
      name: values.name.trim(),
      phone: normalisePhone(values.phone),
      email: values.email.trim(),
      city: effectiveValues.studio,
      studio: effectiveValues.studio,
      project: effectiveProject,
      preferredDay: values.preferredDay,
      finishes: finishText,
      notes: values.notes.trim(),
      message: combinedNotes.slice(0, 1200),
      page: window.location.href,
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        message?: string;
        referenceId?: string;
        deliveredVia?: string[];
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (res.status === 400 && data.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
          setSubmitMessage(data.message || "Please check the highlighted fields above.");
          setStatus("idle");
          return;
        }
        if (res.status === 503 && data.error === "not_configured") {
          setStatus("handoff");
          return;
        }
        setSubmitMessage(
          data.message ||
            "We couldn't submit your enquiry right now. Please try again or continue on WhatsApp."
        );
        setStatus("error");
        return;
      }

      setReferenceId(data.referenceId || "");
      setDeliveredVia(Array.isArray(data.deliveredVia) ? data.deliveredVia : []);
      setStatus("sent");
    } catch {
      setSubmitMessage(
        "Network interruption while sending your enquiry. Please retry or send directly via WhatsApp."
      );
      setStatus("error");
    }
  }

  function reset() {
    setValues(empty);
    setProjectEdited(false);
    setFiles([]);
    setErrors({});
    setTouched({});
    setSubmitMessage("");
    setReferenceId("");
    setDeliveredVia([]);
    setStatus("idle");
  }

  if (status === "sent" || status === "handoff") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col justify-center outline-none lg:min-h-[560px]"
      >
        <span className="dim w-24" aria-hidden="true" />
        <p className="display mt-8 text-5xl">
          Thank you{sentName ? `, ${sentName}` : ""}.
        </p>
        {referenceId && (
          <p className="numeral mt-3 text-[13px] uppercase tracking-[0.08em] text-champagne-ink">
            Reference · {referenceId}
          </p>
        )}
        <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-muted">
          {status === "sent"
            ? deliveredVia.includes("email")
              ? "Your request has reached the studio. We will call on the number you shared within one working day to confirm a time."
              : "Your request is with the studio team. We will call on the number you shared within one working day to confirm a time."
            : "Your details are ready to send to the studio on WhatsApp, so we can confirm a time."}
        </p>
        {status === "sent" && (
          <p className="mt-3 max-w-[460px] text-[15px] leading-7 text-muted">
            Have photos, a floor plan, or inspiration images? Share them on
            WhatsApp so we can prepare for our consultation.
          </p>
        )}
        <dl className="mt-6 max-w-[460px] border-t border-line pt-4 text-[14px]">
          <div className="flex justify-between gap-4 py-1">
            <dt className="text-muted">Studio</dt>
            <dd className="font-medium text-graphite">{effectiveValues.studio}</dd>
          </div>
          <div className="flex justify-between gap-4 py-1">
            <dt className="text-muted">Planning</dt>
            <dd className="text-right font-medium text-graphite">{effectiveValues.project}</dd>
          </div>
          {effectiveValues.preferredDay && (
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-muted">Visit</dt>
              <dd className="text-right font-medium text-graphite">{effectiveValues.preferredDay}</dd>
            </div>
          )}
          {effectiveValues.email.trim() && (
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-muted">Email</dt>
              <dd className="min-w-0 break-all text-right font-medium text-graphite">
                {effectiveValues.email.trim()}
              </dd>
            </div>
          )}
          {hasCustomized && (
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-muted">Finishes</dt>
              <dd className="text-right font-medium text-graphite">
                {formatFinishLines(pick)
                  .map((l) => l.value)
                  .join(" · ")}
              </dd>
            </div>
          )}
        </dl>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={whatsappLink(summary(effectiveValues, finishText))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <WhatsAppIcon size={17} />
            {status === "sent" ? "Continue on WhatsApp" : "Send on WhatsApp"}
          </a>
          <button type="button" onClick={reset} className="link-line">
            Book another visit
          </button>
        </div>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).some((k) => touched[k as Field]);

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="contact-title"
      className="relative"
    >
      {/* Honeypot: hidden from people, bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="f-name"
            data-field="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
            className={input}
            {...a11y("name")}
          />
          <FieldError id="err-name" message={errorFor("name")} />
        </div>

        <div>
          <label htmlFor="f-phone" className={label}>
            Phone number <span aria-hidden="true">*</span>
          </label>
          <input
            id="f-phone"
            data-field="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            required
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={() => blur("phone")}
            className={input}
            {...a11y("phone")}
            aria-describedby={errorFor("phone") ? "err-phone" : "hint-phone"}
          />
          {errorFor("phone") ? (
            <FieldError id="err-phone" message={errorFor("phone")} />
          ) : (
            <p id="hint-phone" className="mt-2 text-[13px] text-muted">
              Mobile number, ideally on WhatsApp
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="f-email" className={label}>
            Email address{" "}
            <span className="normal-case font-normal text-muted">(optional)</span>
          </label>
          <input
            id="f-email"
            data-field="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            placeholder="name@example.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            className={input}
            {...a11y("email")}
            aria-describedby={errorFor("email") ? "err-email" : "hint-email"}
          />
          {errorFor("email") ? (
            <FieldError id="err-email" message={errorFor("email")} />
          ) : (
            <p id="hint-email" className="mt-2 text-[13px] text-muted">
              If you would like drawings or notes sent by email
            </p>
          )}
        </div>

        <fieldset
          className="sm:col-span-2"
          aria-describedby={errorFor("studio") ? "err-studio" : undefined}
        >
          <legend className={label}>
            Preferred studio <span aria-hidden="true">*</span>
          </legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {locations.map((loc, i) => (
              <label key={loc.slug} className="cursor-pointer">
                <input
                  type="radio"
                  name="studio"
                  value={loc.city}
                  checked={effectiveValues.studio === loc.city}
                  onChange={() => set("studio", loc.city)}
                  onBlur={() => blur("studio")}
                  data-field={i === 0 ? "studio" : undefined}
                  className="peer sr-only"
                  required
                />
                <span className="flex min-h-12 items-center justify-between border border-line-strong px-4 text-base transition-colors hover:border-graphite peer-checked:border-graphite peer-checked:bg-graphite peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-champagne-ink">
                  {loc.city}
                </span>
              </label>
            ))}
          </div>
          <FieldError id="err-studio" message={errorFor("studio")} />
        </fieldset>

        <fieldset
          className="sm:col-span-2"
          aria-describedby={errorFor("project") ? "err-project" : undefined}
        >
          <legend className={label}>
            What are you planning? <span aria-hidden="true">*</span>{" "}
            <span className="normal-case tracking-normal">(choose all that apply)</span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {projectTypes.map((p, i) => (
              <label key={p} className="cursor-pointer">
                <input
                  type="checkbox"
                  name="project"
                  value={p}
                  checked={splitProjects(effectiveProject).includes(p)}
                  onChange={() => toggleProject(p)}
                  onBlur={() => blur("project")}
                  data-field={i === 0 ? "project" : undefined}
                  className="peer sr-only"
                />
                <span className={`${chip} gap-2`}>
                  <Check
                    size={14}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="hidden [:checked+*>&]:block"
                  />
                  {p}
                </span>
              </label>
            ))}
          </div>
          <FieldError id="err-project" message={errorFor("project")} />
        </fieldset>

        {hasCustomized && (
          <div className="border border-steel-line bg-steel-tint/90 px-4 py-4 sm:col-span-2 sm:px-5" aria-live="polite">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-steel-line pb-2.5">
              <p className={label}>Selected kitchen finishes</p>
              <div className="flex items-baseline gap-4">
                <Link
                  href="/finishes"
                  className="text-[13px] text-steel-ink underline underline-offset-4 hover:text-graphite"
                >
                  Adjust
                </Link>
                <button
                  type="button"
                  onClick={clearCustomized}
                  className="text-[13px] text-steel-ink underline underline-offset-4 hover:text-graphite"
                >
                  Clear
                </button>
              </div>
            </div>
            <dl className="mt-3 grid gap-3 text-[14px] sm:grid-cols-3 sm:gap-4">
              {formatFinishLines(pick).map((line) => (
                <div key={line.label}>
                  <dt className="text-[13px] text-steel-ink">{line.label}</dt>
                  <dd className="mt-0.5 font-medium text-graphite [font-variant-numeric:tabular-nums]">
                    {line.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="f-day" className={label}>
            Preferred day to visit <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="f-day"
              data-field="preferredDay"
              required
              value={values.preferredDay}
              onChange={(e) => set("preferredDay", e.target.value)}
              onBlur={() => blur("preferredDay")}
              className={`${input} appearance-none pr-8`}
              {...a11y("preferredDay")}
              aria-describedby={errorFor("preferredDay") ? "err-preferredDay" : "hint-day"}
            >
              <option value="">Choose a day</option>
              <option>{ANY_DAY}</option>
              {openDays.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-[calc(50%+4px)] -translate-y-1/2 text-muted"
            />
          </div>
          {errorFor("preferredDay") ? (
            <FieldError id="err-preferredDay" message={errorFor("preferredDay")} />
          ) : (
            <p id="hint-day" className="mt-2 text-[13px] text-muted">
              Open Monday to Saturday. We will call to confirm a time.
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="f-notes" className={label}>
            Anything we should know?{" "}
            <span className="normal-case font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="f-notes"
            rows={3}
            maxLength={800}
            placeholder="The room, a rough size, when you hope to start"
            value={values.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={`${input} resize-y`}
          />
        </div>

        <div className="sm:col-span-2">
          <span className={label}>Photos or plans</span>
          {site.formAcceptsFiles ? (
            <>
              <label
                htmlFor="f-files"
                className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 border-b border-dashed border-line-strong py-2 text-[14px] text-muted transition-colors hover:text-graphite"
              >
                <ImagePlus size={18} strokeWidth={1.5} />
                Add up to {MAX_FILES} images ({MAX_FILE_MB} MB each)
              </label>
              <input
                id="f-files"
                data-field="files"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = "";
                }}
                className="sr-only"
                {...a11y("files")}
              />
              {files.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {files.map((f, i) => (
                    <li
                      key={f.name + i}
                      className="flex items-center justify-between gap-3 text-[13px]"
                    >
                      <span className="truncate">{f.name}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${f.name}`}
                        onClick={() => {
                          const next = files.filter((_, j) => j !== i);
                          setFiles(next);
                          setErrors(validate(effectiveValues, next));
                        }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-muted hover:text-graphite"
                      >
                        <X size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <FieldError id="err-files" message={errorFor("files")} />
            </>
          ) : (
            <p className="mt-2 border-b border-dashed border-line-strong py-2 text-[14px] leading-6 text-muted">
              Share photos, plans or inspiration on{" "}
              <a
                href={whatsappLink(
                  "Hello Sahyadri Steel Studio, I would like to share some reference images for my project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-graphite underline decoration-line-strong underline-offset-4 hover:decoration-graphite"
              >
                WhatsApp
              </a>
              .
            </p>
          )}
        </div>

      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row-reverse sm:items-center sm:justify-between">
        <p className="max-w-[360px] text-[13px] leading-5 text-muted">
          We use your details only to respond to this enquiry. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-graphite">
            privacy note
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary shrink-0 self-start disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              Sending
              <span
                aria-hidden="true"
                className="-my-[15px] -mr-[27px] ml-2.5 flex w-[52px] items-center justify-center self-stretch bg-[var(--action-ink)] text-[var(--action)]"
              >
                <LoaderCircle size={16} className="animate-spin" />
              </span>
            </>
          ) : (
            <>
              Book a studio visit
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="assertive" className="mt-4 space-y-2">
        {hasErrors && status !== "sending" && (
          <p className="text-[13px] text-error">
            {submitMessage || "Please check the highlighted fields above."}
          </p>
        )}
        {status === "error" && (
          <p className="text-[13px] text-error">
            {submitMessage || "We couldn't send your enquiry right now."}{" "}
            <a
              href={whatsappLink(summary(effectiveValues, finishText))}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-graphite underline underline-offset-4"
            >
              Send it on WhatsApp instead
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
