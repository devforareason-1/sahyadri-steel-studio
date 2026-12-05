const FALLBACK_SITE_URL = "https://sahyadristeelstudio.com";

function resolveSiteUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return FALLBACK_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, "");
}

export const site = {
  name: "Sahyadri Steel Studio",
  // Set NEXT_PUBLIC_SITE_URL as a build variable in Cloudflare (see README, Deploy).
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  whatsapp: "916362689220", // Primary WhatsApp number used across the site
  whatsappDisplay: "+91 63626 89220",
  phone: "+91 63626 89220",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? "",
  instagram: "https://www.instagram.com/sahyadristeelstudio/",
  instagramHandle: "@sahyadristeelstudio",
  replyPromise: "We reply within one working day.",
  // Apps Script endpoint does not accept file uploads; reference images go via WhatsApp
  formAcceptsFiles: false,
};

// Show the Google Map in the footer (confirmed by Anna)
export const showFooterMap = true;

export type StudioLocation = {
  slug: string;
  city: string;
  region: string;
  welcome: string;
  coordinates: string;
  address: string;
  hours: string; // as shown to visitors
  // The same hours in schema.org form for search engines, e.g. "Mo-Sa 10:30-19:30".
  // Omitted from the structured data while empty.
  schemaHours: string;
  phone: string;
  whatsapp: string;
  mapUrl: string;
  mapEmbed: string;
};

export const locations: StudioLocation[] = [
  {
    slug: "shivamogga",
    city: "Shivamogga",
    region: "Karnataka",
    welcome:
      "Near the foothills of the Western Ghats, our Shivamogga studio is a place to talk through your plans, compare finishes and begin shaping a space around the way you live.",
    coordinates: "13.93° N, 75.57° E",
    address:
      "Karnataka Sangha Building, 1st floor, Bengaluru - Honnavar Rd, opp. South Indian Bank, Shivamogga, Karnataka 577201",
    hours: "Mon – Sat, 10:30 AM – 7:30 PM",
    schemaHours: "Mo-Sa 10:30-19:30",
    phone: "+91 63626 89220 / +91 94481 20144",
    whatsapp: "", // Falls back to site.whatsapp automatically
    mapUrl: "https://maps.app.goo.gl/244m91UGXWSyZP797",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27920.264006335226!2d75.54962129661253!3d13.93274906775844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbba9dbee4e1061%3A0x819c7b1817204c1f!2sCromatica%20Stainless%20Steel%20Kitchens%20and%20Interiors!5e0!3m2!1sen!2sin!4v1794192829235!5m2!1sen!2sin",
  },
  {
    slug: "udupi",
    city: "Udupi",
    region: "Karnataka",
    welcome:
      "On the coast, our Udupi studio brings the same considered approach to homes that live with sea air, monsoon seasons and busy family kitchens.",
    coordinates: "13.34° N, 74.75° E",
    address: "", // Hidden until Udupi street address is shared
    hours: "Mon – Sat, 10:30 AM – 7:30 PM",
    schemaHours: "Mo-Sa 10:30-19:30",
    phone: "+91 63626 89220 / +91 94481 20144",
    whatsapp: "", // Falls back to site.whatsapp automatically
    mapUrl: "", // Hidden until Udupi Google Maps link is shared
    mapEmbed: "",
  },
];

export const defaultWhatsappMessage =
  "Hello Sahyadri Steel Studio, I would like to enquire about a customised interior project.";

export function whatsappLink(
  message: string = defaultWhatsappMessage,
  number: string = site.whatsapp
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = whatsappLink();

export function telLink(phone: string) {
  // Uses the first phone number when multiple are separated by "/" so tel: stays valid
  const primary = phone.split("/")[0] ?? phone;
  return `tel:${primary.replace(/[^\d+]/g, "")}`;
}