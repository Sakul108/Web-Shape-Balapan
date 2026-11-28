import { useCallback, useEffect, useRef, useState } from "react"
import { Star, X, ChevronLeft, ChevronRight } from "lucide-react"
import "../styles/sb.css"
import Seo from "../components/Seo"
import { SITE, crumbs } from "../components/seoData"
import { Eyebrow, Squiggle, Wave, CtaBand } from "../components/ui"

import heroImg   from "../assets/images/Stories.webp"
import Tika      from "../assets/images/artwork/Tika.webp"
import TV        from "../assets/images/artwork/TV.webp"
import Village   from "../assets/images/artwork/Village.webp"
import Env       from "../assets/images/artwork/Env.webp"
import Holi      from "../assets/images/artwork/Holi.webp"
import Child     from "../assets/images/artwork/Child.webp"
import Saraswati from "../assets/images/artwork/Saraswati.webp"
import Fish      from "../assets/images/artwork/Fish.webp"
import Festivals from "../assets/images/artwork/Festivals.webp"
import Art       from "../assets/images/artwork/Art.webp"

// Where the hero photo is cropped
const HERO_FOCUS = "center 50%"

// Three themes and their colors
const THEMES = {
  "Culture":       { color: "#C9684F", bg: "#E8927A22" },
  "Education":     { color: "#3F86B0", bg: "#7EB5D622" },
  "Nature & Play": { color: "#5E9150", bg: "#9AC48C22" },
}
const THEMES_LIST = Object.keys(THEMES)
const themeVars = (theme) => ({ "--t": THEMES[theme].color, "--tb": THEMES[theme].bg })

// Artworks (featured ones get a gold star)
const ARTWORKS = [
  { id: "dashain", image: Tika, title: "Tika Day", theme: "Culture", medium: "Crayon on paper", caption: "A student reflecting the moment of receiving tika from their elders — red forehead, kites, swings and comfort.", featured: true },
  { id: "village", image: Village, title: "The Village", theme: "Nature & Play", medium: "Watercolour", caption: "Washed in watercolors and memories; a glimpse of the village where the air is pure, the hills stand as old guardians, and every stone house has a story to tell.", featured: true },
  { id: "saraswati-puja", image: Saraswati, title: "The Melody of Wisdom", theme: "Culture", medium: "Watercolor on paper", caption: "A young learner reflecting on the blessings of the goddess of knowledge — a wooden veena, flowing white robes, musical notes, and deep focus.", featured: true },
  { id: "bal-krishna", image: Festivals, title: "Little Krishna", theme: "Culture", medium: "Colored pencil and marker on paper", caption: "A primary student reflecting on the playful legends of Janmashtami — yellow robes, peacock feathers, butter pots, and mischievous eyes.", featured: true },
  { id: "TV", image: TV, title: "Digital World", theme: "Education", medium: "Markers", caption: "A primary student reflecting on the joy of weekend mornings — favorite cartoons, bright screens, imaginary friends, and pure excitement.", featured: true },
  { id: "pencil-portrait", image: Art, title: "Serenity", theme: "Culture", medium: "Pencil shading on paper", caption: "A young learner reflecting on the calmness of maternal traditions — closed eyes, gentle features, traditional bindi, and silent devotion.", featured: true },
  { id: "planting-trees", image: Env, title: "Nurturing the Roots", theme: "Nature & Play", medium: "Sketch pen and marker on paper", caption: "A primary student reflecting on a school environmental day — young saplings, watering cans, loose soil, and shared teamwork.", featured: false },
  { id: "holi-celebration", image: Holi, title: "Colors of Joy", theme: "Culture", medium: "Crayon and marker on paper", caption: "A primary student reflecting on the madness of a spring festival — flying water balloons, colored powder, wet clothes, and pure laughter.", featured: false },
  { id: "childrens-day", image: Child, title: "Hand in Hand", theme: "Education", medium: "Colored pencil and crayon on paper", caption: "A primary student celebrating the spirit of togetherness — smiling faces, linked hands, playground unity, and inclusive friendships.", featured: false },
  { id: "colorful-fishes", image: Fish, title: "Friends in the Deep", theme: "Nature & Play", medium: "Sketch pen and marker on paper", caption: "A primary student exploring the mysteries of underwater life — vibrant fish scales, rolling ocean waves, deep currents, and silent companionship.", featured: false },
]

// Structured data for search engines
const LD = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Their Stories in Colour: student artwork from Shape Balapan",
    url: `${SITE}/stories`,
    about: "Artwork made by children after play-based learning sessions in Nepal",
    isPartOf: { "@id": `${SITE}/#website` },
  },
  crumbs([["Home", "/"], ["Stories", "/stories"]]),
]

// Small colored theme label
const ThemePill = ({ theme }) => (
  <span className="theme-pill" style={themeVars(theme)}><i />{theme}</span>
)

// One artwork card (the photo opens the viewer)
const ArtCard = ({ artwork, onOpen }) => (
  <article className="art-card reveal" style={themeVars(artwork.theme)}>
    <button type="button" className="art-img" onClick={onOpen} aria-label={`View "${artwork.title}" larger`}>
      <img src={artwork.image} alt={`${artwork.title}: ${artwork.medium}`} loading="lazy" decoding="async" />
      {artwork.featured && (
        <span className="art-star" aria-label="Featured artwork"><Star size={14} color="#183B4E" fill="#183B4E" strokeWidth={0} /></span>
      )}
    </button>
    <div className="art-body">
      <ThemePill theme={artwork.theme} />
      <h3 className="art-title">“{artwork.title}”</h3>
      <p className="art-medium">{artwork.medium}</p>
      <div className="art-rule" />
      <p className="art-cap">{artwork.caption}</p>
    </div>
  </article>
)

// One number in the blue stats band
const Stat = ({ value, label }) => (
  <div className="stat-item"><b>{value}</b><span>{label}</span></div>
)

// Stories page
const Stories = () => {
  const [theme, setTheme] = useState("All")
  const [open, setOpen] = useState(null)
  const touchX = useRef(null)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  const shown = theme === "All" ? ARTWORKS : ARTWORKS.filter((a) => a.theme === theme)
  const total = shown.length
  const isOpen = open !== null && open < total

  const openAt = (i) => { lastFocus.current = document.activeElement; setOpen(i) }
  const closeBox = useCallback(() => {
    setOpen(null)
    if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus()
  }, [])
  const go = useCallback((d) => setOpen((i) => (i === null ? null : (i + d + total) % total)), [total])

  // Keyboard controls and scroll lock while the viewer is open
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e) => {
      if (e.key === "Escape") closeBox()
      else if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    if (closeRef.current) closeRef.current.focus()
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [isOpen, closeBox, go])

  // Swipe on phones
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }

  const current = isOpen ? shown[open] : null
  const counts = (t) => (t === "All" ? ARTWORKS.length : ARTWORKS.filter((a) => a.theme === t).length)

  return (
    <main className="sb">
      <Seo
        title="Stories: Student Artwork from Shape Balapan | Play-Based Learning in Nepal"
        description="Browse artwork made by children after Shape Balapan sessions in Nepal: festivals, village life, nature and school, drawn freely with no prompt."
        path="/stories"
        jsonLd={LD}
      />

      {/* Hero (same layout as Team, Vision and Projects) */}
      <section className="sb-section page-hero tone-navy grain dotgrid">
        <div className="glow" style={{ top: -90, right: -90, width: 340, height: 340, background: "#DDA853", opacity: 0.12 }} aria-hidden="true" />
        <div className="sb-wrap page-hero-grid">
          <div className="page-hero-copy">
            <Eyebrow label="Shape Balapan" dark />
            <h1 className="display up">Their<br /><span className="mark">Stories</span><br />in Colour</h1>
            <Squiggle />
            <p className="lead">
              Every brushstroke here belongs to a child who was given space to imagine. These artworks are the living proof of what play-based learning unlocks.
            </p>
          </div>
          <div className="frame up" style={{ animationDelay: ".2s" }}>
            <div className="frame-img">
              <img src={heroImg} alt="Children's artwork from Shape Balapan sessions" fetchPriority="high" decoding="async" style={{ objectPosition: HERO_FOCUS }} />
            </div>
          </div>
        </div>
        <Wave color="#F5EEDC" />
      </section>

      {/* Intro */}
      <section className="sb-section tone-canvas grain">
        <div className="sb-wrap">
          <div className="intro-copy">
            <Eyebrow label="About This Gallery" />
            <h2 className="h2" style={{ marginBottom: 20, fontSize: "clamp(28px, 4vw, 44px)" }}>Art as evidence of learning</h2>
            <p>
              After each Shape Balapan session, children are offered unstructured time to draw, paint, or create with whatever materials are available. We don't give them a prompt — we give them freedom. What they choose to make tells us more about what they absorbed than any test could.
            </p>
            <p>Artworks are organised into three themes that reflect what children returned to most naturally:</p>
            <div className="theme-row">
              {THEMES_LIST.map((t) => <ThemePill key={t} theme={t} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="sb-section tone-blue stats-band">
        <div className="sb-wrap stats-row">
          <Stat value={`${ARTWORKS.length}+`} label="Artworks" />
          <div className="stat-div" aria-hidden="true" />
          <Stat value="8+" label="Students" />
          <div className="stat-div" aria-hidden="true" />
          <Stat value={`${THEMES_LIST.length}`} label="Themes" />
          <div className="stat-div" aria-hidden="true" />
          <Stat value="4+" label="Mediums" />
        </div>
      </section>

      {/* Gallery */}
      <section className="sb-section tone-paper grain" aria-label="Artwork gallery">
        <div className="sb-wrap">
          <Eyebrow label="The Collection" />
          <h2 className="h2" style={{ marginBottom: 28 }}>All Artworks</h2>

          <div className="filter-bar">
            <div className="tabs" role="group" aria-label="Filter artworks by theme">
              {["All", ...THEMES_LIST].map((t) => (
                <button key={t} type="button" className="tab" aria-pressed={theme === t} onClick={() => { setTheme(t); setOpen(null) }}>
                  {t} · {counts(t)}
                </button>
              ))}
            </div>
            <p className="filter-count"><Star size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 4 }} />= featured · tap a photo to enlarge</p>
          </div>

          <div className="art-grid">
            {shown.map((a, i) => <ArtCard key={a.id} artwork={a} onOpen={() => openAt(i)} />)}
          </div>
        </div>

        {isOpen && (
          <div className="lb" role="dialog" aria-modal="true" aria-label={`Artwork ${open + 1} of ${total}`} onClick={closeBox} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={(e) => { e.stopPropagation(); closeBox() }} aria-label="Close artwork">
              <X size={18} />
            </button>
            <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous artwork">
              <ChevronLeft size={22} />
            </button>
            <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next artwork">
              <ChevronRight size={22} />
            </button>
            <figure key={current.id} onClick={(e) => e.stopPropagation()}>
              <img src={current.image} alt={`${current.title}: ${current.medium}`} />
              <figcaption className="lb-cap">
                <b>“{current.title}”</b>
                {current.caption}
                <small>{current.medium} · {open + 1} / {total}</small>
              </figcaption>
            </figure>
          </div>
        )}
      </section>

      <CtaBand title="Meet the people" sub="Every artwork collected by the Team" to="/team" label="Meet our team" />
    </main>
  )
}

export default Stories