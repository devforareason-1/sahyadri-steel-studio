import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { isValidEmail, isValidPhone, normalisePhone } from "@/lib/enquiry";
import { locations } from "@/data/site";

// Receives the quote / consultation enquiry form, validates all inputs, assigns
// a reference ID, and delivers via configured server channels (Resend email API
// when RESEND_API_KEY + ENQUIRY_TO_EMAIL are present, and/or Google Apps Script).

export const dynamic = "force-dynamic";

// The Google Apps Script that writes enquiries to the sheet
// (scripts/enquiry-sheet.gs). Both values are Worker secrets: FORM_ENDPOINT is
// the script's /exec URL and FORM_SECRET a shared string the script checks,
// so the URL alone can't write to the sheet. Without them the form hands the
// visitor to WhatsApp instead.
const formEndpoint = () => process.env.FORM_ENDPOINT?.trim() || "";
const formSecret = () => process.env.FORM_SECRET?.trim() || "";

// Spam limit. On Cloudflare the ENQUIRY_LIMITER binding (wrangler.jsonc)
// counts across the network. Without it (`next dev`), an in-memory count
// stands in, which only sees one process.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

async function limited(ip: string) {
  try {
    const limiter = (getCloudflareContext().env as { ENQUIRY_LIMITER?: RateLimiter }).ENQUIRY_LIMITER;
    if (limiter) return !(await limiter.limit({ key: ip })).success;
  } catch {
    // Not running on Cloudflare: fall through to the in-memory count.
  }
  return limitedInMemory(ip);
}

function limitedInMemory(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function escapeHtml(raw: string) {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function makeReferenceId() {
  const now = new Date();
  const stamp = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("");
  const token = crypto.randomUUID().slice(0, 4).toUpperCase();
  return `SSS-${stamp}-${token}`;
}

type DeliveryInput = {
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  studio: string;
  project: string;
  preferredDay: string;
  dimensions: string;
  budget: string;
  finishes: string;
  notes: string;
  message: string;
  page: string;
};

async function sendViaResend(payload: DeliveryInput) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toRaw = process.env.ENQUIRY_TO_EMAIL?.trim();
  if (!apiKey || !toRaw) return { attempted: false, ok: false };

  const to = toRaw
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);
  if (to.length === 0) return { attempted: false, ok: false };

  const from =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    "Sahyadri Steel Studio <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Reference", payload.referenceId],
    ["Name", payload.name],
    ["Phone / WhatsApp", payload.phone],
    ...(payload.email ? ([["Email", payload.email]] as [string, string][]) : []),
    ["Preferred studio", payload.studio],
    ["Project type", payload.project],
    ...(payload.preferredDay ? ([["Preferred visit day", payload.preferredDay]] as [string, string][]) : []),
    ...(payload.dimensions ? ([["Dimensions / requirements", payload.dimensions]] as [string, string][]) : []),
    ...(payload.budget ? ([["Budget range", payload.budget]] as [string, string][]) : []),
    ...(payload.finishes ? ([["Selected finishes", payload.finishes]] as [string, string][]) : []),
    ...(payload.notes ? ([["Additional notes", payload.notes]] as [string, string][]) : []),
    ...(payload.page ? ([["Submitted from", payload.page]] as [string, string][]) : []),
  ];

  const plainText = [
    `New Quote Request (${payload.referenceId})`,
    "",
    ...rows.map(([k, v]) => `${k}:\n${v}`),
  ].join("\n\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;color:#2b211b;background:#f7f1e8;padding:24px;border:1px solid #cbb49a;">
      <p style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#825326;margin:0 0 8px;">Sahyadri Steel Studio · New Quote Request</p>
      <h2 style="margin:0 0 18px;font-weight:400;font-size:22px;">${escapeHtml(payload.studio)} Studio — ${escapeHtml(payload.name)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:10px 12px 10px 0;border-top:1px solid #d9cbb8;color:#665548;vertical-align:top;width:160px;">${escapeHtml(k)}</td><td style="padding:10px 0;border-top:1px solid #d9cbb8;color:#2b211b;white-space:pre-line;">${escapeHtml(v)}</td></tr>`
          )
          .join("")}
      </table>
    </div>
  `.trim();

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      ...(payload.email ? { reply_to: payload.email } : {}),
      subject: `[Sahyadri Visit ${payload.referenceId}] ${payload.studio} — ${payload.name}`,
      text: plainText,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend answered ${res.status}${errText ? `: ${errText.slice(0, 160)}` : ""}`);
  }
  return { attempted: true, ok: true };
}

async function sendViaWebhook(payload: DeliveryInput) {
  const endpoint = formEndpoint();
  const token = formSecret();
  if (!endpoint || !token) return { attempted: false, ok: false };

  const fields = new URLSearchParams({
    token,
    referenceId: payload.referenceId,
    name: payload.name,
    phone: payload.phone,
    ...(payload.email ? { email: payload.email } : {}),
    studio: payload.studio,
    project: payload.project,
    preferredDay: payload.preferredDay,
    ...(payload.finishes ? { finishes: payload.finishes } : {}),
    message: payload.message,
    page: payload.page,
  });

  const res = await fetch(endpoint, {
    method: "POST",
    body: fields,
    redirect: "follow",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Sheet script answered ${res.status}`);
  // Apps Script answers 200 even when the script fails, so trust only its
  // own { ok: true }.
  const answer = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!answer?.ok) throw new Error(`Sheet script refused: ${answer?.error ?? "not JSON"}`);
  return { attempted: true, ok: true };
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (await limited(ip)) {
    return NextResponse.json(
      { ok: false, error: "too_many", message: "Too many submissions right now. Please try again in a few minutes or message on WhatsApp." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill it. Answer as if it worked.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true, referenceId: makeReferenceId() });
  }

  const name = text(body.name, 80);
  const phoneRaw = text(body.phone, 20);
  const email = text(body.email, 120);
  const studio = text(body.studio, 40);
  const project = text(body.project, 200);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (!isValidPhone(phoneRaw)) {
    fieldErrors.phone = "Enter a valid 10-digit mobile number or + country code.";
  }
  if (!isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address, or leave it blank.";
  }
  if (!locations.some((l) => l.city === studio)) {
    fieldErrors.studio = "Choose Shivamogga or Udupi studio.";
  }
  if (!project) {
    fieldErrors.project = "Select at least one type of project.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "invalid", fieldErrors, message: "Please check the highlighted details." },
      { status: 400 }
    );
  }

  const referenceId = makeReferenceId();
  const payload: DeliveryInput = {
    referenceId,
    name,
    phone: normalisePhone(phoneRaw),
    email,
    studio,
    project,
    preferredDay: text(body.preferredDay, 80),
    dimensions: text(body.dimensions, 600),
    budget: text(body.budget, 40),
    finishes: text(body.finishes, 500),
    notes: text(body.notes, 800),
    message: text(body.message, 1200),
    page: text(body.page, 300),
  };

  const hasEmailChannel = Boolean(process.env.RESEND_API_KEY?.trim() && process.env.ENQUIRY_TO_EMAIL?.trim());
  const hasWebhookChannel = Boolean(formEndpoint() && formSecret());

  if (!hasEmailChannel && !hasWebhookChannel) {
    return NextResponse.json(
      {
        ok: false,
        error: "not_configured",
        message: "Direct form delivery is not configured on this server yet. Please send your enquiry via WhatsApp.",
      },
      { status: 503 }
    );
  }

  const results = await Promise.allSettled([
    sendViaResend(payload),
    sendViaWebhook(payload),
  ]);

  const deliveredVia: string[] = [];
  if (results[0].status === "fulfilled" && results[0].value.ok) deliveredVia.push("email");
  else if (results[0].status === "rejected") {
    console.error("Resend enquiry delivery failed:", results[0].reason);
  }

  if (results[1].status === "fulfilled" && results[1].value.ok) deliveredVia.push("sheet");
  else if (results[1].status === "rejected") {
    console.error("Webhook enquiry delivery failed:", results[1].reason);
  }

  if (deliveredVia.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "upstream",
        message: "We could not reach the studio inbox right now. Please try again or continue on WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    deliveredVia,
  });
}
