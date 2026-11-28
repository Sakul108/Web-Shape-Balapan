// Site-wide SEO constants and helpers
export const SITE = "https://shape-balapan.ird.com.np"
export const SITE_NAME = "Shape Balapan"
export const DEFAULT_IMAGE = `${SITE}/og-image.jpg`

export const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${SITE}/#org`,
  name: "Shape Balapan",
  url: SITE,
  description:
    "Shape Balapan brings play-based, game-led learning into Nepal's primary classrooms and researches how it can shape education policy.",
  email: "shapebalapan@gmail.com",
  foundingDate: "2025",
  founder: { "@type": "Person", name: "Aastha Ghimire" },
  parentOrganization: { "@type": "Organization", name: "Institute for Rural Development", url: "https://ird.com.np/" },
  areaServed: "Nepal",
  address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
  sameAs: ["https://www.instagram.com/shape_balapan"],
}

// Builds a breadcrumb list from [name, path] pairs
export const crumbs = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE}${path}`,
  })),
})