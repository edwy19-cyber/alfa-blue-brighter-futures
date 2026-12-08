// Central content config. Keep copy here so future Arabic/French versions can mirror this structure.
export const NAV = [
  { to: "/", label: "Home" },
  { to: "/ai-coding-literacy/", label: "Digital Literacy" },
  { to: "/financial-literacy/", label: "Financial Literacy" },
  { to: "/partnerships/", label: "Partnerships & Impact" },
  { to: "/about/", label: "About & Expertise" },
  { to: "/safeguarding/", label: "Safeguarding" },
  { to: "/contact/", label: "Contact" },
] as const;

export const SITE_URL = "https://alfablueme.com";

export const LEGAL_NAME = "ALFA BLUE Management Consulting LLC";
export const REGISTERED_ADDRESS = ["16192 Coastal Highway", "Lewes, Delaware 19958", "County of Sussex, USA"] as const;
export const EGYPT_OFFICE_ADDRESS = ["46 A.R. Sanhoury Street", "Nasr City", "Cairo | Egypt."] as const;

const SHARE_ORIGIN = "https://alfablueme.com";
const SHARE_IMAGE = `${SHARE_ORIGIN}/og-share-v4.png`;

/** Canonical public URL: https, no www, always a trailing slash. */
export function canonicalUrl(path = "/") {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${SITE_URL}/${clean}/` : `${SITE_URL}/`;
}

/** Organization + WebSite structured data, output once site-wide from the root route. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "ALFA BLUE",
        legalName: LEGAL_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/alfa-blue-header-logo.png`,
        email: "ReachUs@alfablueme.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: REGISTERED_ADDRESS[0],
          addressLocality: "Lewes",
          addressRegion: "DE",
          postalCode: "19958",
          addressCountry: "US",
        },
        location: {
          "@type": "Place",
          name: "Egypt office",
          address: {
            "@type": "PostalAddress",
            streetAddress: EGYPT_OFFICE_ADDRESS[0],
            addressLocality: "Nasr City, Cairo",
            addressCountry: "EG",
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "ALFA BLUE",
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function pageHead(title: string, description: string, path = "/") {
  const full = `${title} | ALFA BLUE`;
  const crumbs =
    canonicalUrl(path) === canonicalUrl("/")
      ? []
      : [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
                { "@type": "ListItem", position: 2, name: title, item: canonicalUrl(path) },
              ],
            }),
          },
        ];
  return {
    scripts: crumbs,
    links: [{ rel: "canonical", href: canonicalUrl(path) }],
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl(path) },
      { property: "og:site_name", content: "ALFA BLUE" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "627" },
      { property: "og:image:alt", content: "ALFA BLUE logo" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
  };
}
