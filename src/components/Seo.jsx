import { useEffect } from "react"
import { SITE, SITE_NAME, DEFAULT_IMAGE, ORG_LD } from "./seoData"

const upsert = (selector, create, apply) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  apply(el)
}

const meta = (attr, key, content) =>
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const m = document.createElement("meta")
      m.setAttribute(attr, key)
      return m
    },
    (m) => m.setAttribute("content", content)
  )

const link = (rel, href) =>
  upsert(
    `link[rel="${rel}"]`,
    () => {
      const l = document.createElement("link")
      l.setAttribute("rel", rel)
      return l
    },
    (l) => l.setAttribute("href", href)
  )

const Seo = ({ title, description, path = "/", image = DEFAULT_IMAGE, type = "website", jsonLd = [], noindex = false }) => {
  const url = `${SITE}${path}`
  const ld = JSON.stringify([ORG_LD, ...jsonLd])

  useEffect(() => {
    document.title = title
    meta("name", "description", description)
    meta("name", "robots", noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large")
    link("canonical", url)

    meta("property", "og:type", type)
    meta("property", "og:site_name", SITE_NAME)
    meta("property", "og:locale", "en_US")
    meta("property", "og:title", title)
    meta("property", "og:description", description)
    meta("property", "og:url", url)
    meta("property", "og:image", image)

    meta("name", "twitter:card", "summary_large_image")
    meta("name", "twitter:title", title)
    meta("name", "twitter:description", description)
    meta("name", "twitter:image", image)

    document.getElementById("sb-jsonld")?.remove()
    const s = document.createElement("script")
    s.type = "application/ld+json"
    s.id = "sb-jsonld"
    s.text = ld
    document.head.appendChild(s)
    return () => s.remove()
  }, [title, description, url, image, type, noindex, ld])

  return null
}

export default Seo