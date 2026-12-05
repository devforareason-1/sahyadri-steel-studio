"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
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

const budgets = [
  "Under ₹2 lakh",
  "₹2 – 5 lakh",
  "₹5 – 10 lakh",
  "₹10 – 20 lakh",
  "Above ₹20 lakh",
  "Prefer to discuss",
];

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
  dimensions: string;
  budget: string;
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
  dimensions: "",
  budget: "",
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
    `Project type: ${v.project}`,
    v.dimensions.trim() && `Dimensions / requirements: ${v.dimensions.trim()}`,
    finishText && `Selected finishes:\n${finishText}`,
    v.budget && `Budget range: ${v.budget}`,
    v.notes.trim() && `Notes: ${v.notes.trim()}`,
  ].filter(Boolean);
  return `Hello Sahyadri Steel Studio, I would like to enquire about a customised interior project.\n\n${details.join("\n")}`;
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
  const pathname = usePathname();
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

  const finishText = hasCustomized ? formatFinishBlock(pick) : "";
  const effectiveProject =
    projectEdited || !hasCustomized
      ? values.project
      : values.project && values.project !== NOT_SURE
        ? values.project
        : "Stainless-steel kitchen";
  const effectiveValues: Values = { ...values, project: effectiveProject };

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
      city: values.studio,
      studio: values.studio,
      project: effectiveProject,
      dimensions: values.dimensions.trim(),
      budget: values.budget,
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
              ? "Your quote request has been delivered to our studio inbox. Our team will get back to you within one working day."
              : "Your enquiry has been logged with our studio team. We will get in touch on the number you shared within one working day."
            : "Your enquiry details and selected finishes are ready to send directly via WhatsApp."}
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
            <dt className="text-muted">Project</dt>
            <dd className="text-right font-medium text-graphite">{effectiveValues.project}</dd>
          </div>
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
            Send another enquiry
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
              For written quotations and elevation drawings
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
                  checked={values.studio === loc.city}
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
            Project type <span aria-hidden="true">*</span>{" "}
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
                  href={pathname === "/" ? "/#finishes" : "/finishes"}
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
          <label htmlFor="f-dimensions" className={label}>
            Approximate dimensions or requirements
          </label>
          <textarea
            id="f-dimensions"
            rows={2}
            maxLength={600}
            placeholder="e.g. L-shaped kitchen, roughly 10 ft × 8 ft, with plate baskets and a tall pantry pull-out"
            value={values.dimensions}
            onChange={(e) => set("dimensions", e.target.value)}
            className={`${input} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="f-budget" className={label}>
            Budget range <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <div className="relative">
            <select
              id="f-budget"
              value={values.budget}
              onChange={(e) => set("budget", e.target.value)}
              className={`${input} appearance-none pr-8`}
            >
              <option value="">Select a range</option>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-0 top-[calc(50%+4px)] -translate-y-1/2 text-muted"
            />
          </div>
        </div>

        <div>
          <span className={label}>Reference images</span>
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

        <div className="sm:col-span-2">
          <label htmlFor="f-notes" className={label}>
            Additional notes
          </label>
          <textarea
            id="f-notes"
            rows={3}
            maxLength={800}
            placeholder="Timeline, style preferences, anything else we should know"
            value={values.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={`${input} resize-y`}
          />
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
              Sending request
              <span
                aria-hidden="true"
                className="-my-[15px] -mr-[27px] ml-2.5 flex w-[52px] items-center justify-center self-stretch bg-[var(--action-ink)] text-[var(--action)]"
              >
                <LoaderCircle size={16} className="animate-spin" />
              </span>
            </>
          ) : (
            <>
              Request a Quote
              <ArrowRight size={16} strokeWidth={1.6} />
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
