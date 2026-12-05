// Shared by the enquiry form (in the browser) and /api/enquiry (on the server),
// so both agree on what a valid enquiry is.

// 10-digit Indian mobile numbers, or international + numbers kept with "+".
export function normalisePhone(raw: string) {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+") && !trimmed.startsWith("+91")) {
    return digits ? `+${digits}` : "";
  }
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

// An Indian mobile, or an international number written with its + country code
// (visitors abroad, family members buying for a home here).
export function isValidPhone(raw: string) {
  const text = raw.trim();
  if (/^[6-9]\d{9}$/.test(normalisePhone(text))) return true;
  const digits = text.replace(/\D/g, "");
  return text.startsWith("+") && !text.startsWith("+91") && digits.length >= 8 && digits.length <= 15;
}

// Optional customer email: blank is allowed, non-empty must be a well-formed email address.
export function isValidEmail(raw: string) {
  const text = raw.trim();
  if (!text) return true;
  if (text.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
}

export type FinishSpecsPayload = {
  fronts: string;
  worktop: string;
  hardware: string;
};

