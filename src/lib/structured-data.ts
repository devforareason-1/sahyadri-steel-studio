import { locations, site, type StudioLocation } from "@/data/site";

// A key only when its value is filled in data/site.ts.
const optional = (key: string, value: string) => (value ? { [key]: value } : {});

// schema.org takes one number per telephone; data/site.ts may list several
// separated by "/", so the first is used.
function primaryPhone(phone: string) {
  return (phone.split("/")[0] ?? "").trim();
}

// "13.93° N, 75.57° E" → GeoCoordinates, or nothing if it doesn't parse.
function geo(coordinates: string) {
  const m = coordinates.match(/([\d.]+)°\s*([NS]),\s*([\d.]+)°\s*([EW])/);
  if (!m) return {};
  const latitude = Number(m[1]) * (m[2] === "S" ? -1 : 1);
  const longitude = Number(m[3]) * (m[4] === "W" ? -1 : 1);
  return { geo: { "@type": "GeoCoordinates", latitude, longitude } };
}

// schema.org description of the studio for search engines: the business,
// with each studio as a department. Address lines, phone numbers and hours
// are included only once they are filled in data/site.ts.
export function businessJsonLd(description: string) {
  const url = `${site.url}/`;
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${url}#business`,
    name: site.name,
    url,
    description,
    // No image until there is a photograph of the studio's own work: the
    // current kitchen photographs are stock and must not be presented as ours.
    ...optional("telephone", primaryPhone(site.phone)),
    ...optional("email", site.email),
    sameAs: [site.instagram],
    areaServed: locations.map((loc) => loc.city),
    department: locations.map((loc) => studioJsonLd(loc)),
  };
}

// One studio as a local business: used inside the business above and,
// with a context and parent, on the studio's own page (/studios/[slug]).
export function studioJsonLd(loc: StudioLocation, standalone = false) {
  const home = `${site.url}/`;
  return {
    ...(standalone && { "@context": "https://schema.org" }),
    "@type": "HomeAndConstructionBusiness",
    "@id": `${home}#studio-${loc.slug}`,
    name: `${site.name}, ${loc.city}`,
    url: `${site.url}/studios/${loc.slug}`,
    ...(standalone && { parentOrganization: { "@id": `${home}#business` } }),
    address: {
      "@type": "PostalAddress",
      ...optional("streetAddress", loc.address),
      addressLocality: loc.city,
      addressRegion: loc.region,
      addressCountry: "IN",
    },
    ...optional("telephone", primaryPhone(loc.phone || site.phone)),
    ...optional("openingHours", loc.schemaHours),
    ...optional("hasMap", loc.mapUrl),
    ...geo(loc.coordinates),
  };
}

// A solution page: the service the studio offers, and where the page sits
// in the site, so a search result can show "Home › Vanity Units".
export function serviceJsonLd(service: {
  slug: string;
  title: string;
  searchDescription: string;
  faqs: { question: string; answer: string }[];
}) {
  const home = `${site.url}/`;
  const url = `${site.url}/services/${service.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.searchDescription,
        url,
        provider: { "@id": `${home}#business` },
        areaServed: locations.map((loc) => ({ "@type": "City", name: loc.city })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: home },
          { "@type": "ListItem", position: 2, name: service.title, item: url },
        ],
      },
      // The questions shown in the page's FAQ, word for word.
      ...(service.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: service.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };
}

// Serialised for a <script type="application/ld+json">, with "<" escaped so
// no value can close the script tag early.
export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
