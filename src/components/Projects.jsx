import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { ArrowRight, BookOpen, Snowflake, Search, FileText, Download, Link2, Check } from "lucide-react"
import "../styles/sb.css"
import Seo from "../components/Seo"
import { SITE, crumbs } from "../components/seoData"
import { TopLink, Eyebrow, Squiggle, Wave, Tag, SectionHead, CtaBand } from "../components/ui"
import texture from "../assets/images/Shapes.webp"
import heroImg from "../assets/images/Projects.webp"
import Shapes from "../assets/images/Theme.webp"
import air from "../assets/images/Air.webp"
import story from "../assets/images/English.webp"
import Molecules from "../assets/images/Science.webp"
import Gyan from "../assets/images/Saraswati.webp"
import maths from "../assets/images/Maths.webp"
import ebookCover from "../assets/images/EbookCover.webp"

// Summer 2026 research teams
const summerTeams = [
  {
    id: "p1", number: "01", title: "From Parliament to Classroom",
    researchQuestion: "Is there any gap between government policy on no-examination for elementary school and the lived realities? Why?",
    description: "Participants will visit schools, parents, and students to interview them on the current status of the no-examination policy set by the Nepal government. They shall document the interviews as a discourse paper to identify the possible causes of whatever the situation is, a journey to understand the real state of policy implementation once the decision is made in Parliament.",
    tags: ["Policy Research", "Field Interviews", "Discourse Paper"], icon: Search, dark: true,
  },
  {
    id: "p2", number: "02", title: "Rethinking Assessment",
    researchQuestion: "How is the credibility of non-examination assessment established?",
    description: "Students will conduct a literature review on assessment decisions and practices made across the world, centred at the elementary level in three countries. Following this, participants will choose one chapter from either English or Mathematics and design a detailed lesson plan including phases of teaching and assessment, then present their work in front of a judge panel.",
    tags: ["Literature Review", "Lesson Design", "Panel Presentation"], icon: FileText, dark: false,
  },
]

// E-book details
const ebook = {
  title: "Rethinking Assessment",
  subtitle: "Essays on Assessment for Learning and Assessment of Learning",
  authors: ["Mhigshang Omo Lama Yolmo", "Upsana Thapa", "Elvina Baral", "Dibyansh Shah"],
  description: "Four essays written for Team 2's research track, each engaging with Terry Crooks' work on assessment in the accountability era to ask how Nepal might balance formative feedback with national standards.",
  pdfHref: `${import.meta.env.BASE_URL}ebook/rethinking-assessment.pdf`,
}

// Case studies (each page is registered in App.jsx)
const caseStudies = [
  {
    title: "When learning outcomes are not met",
    subtitle: "A case study of fifth grade students in Kaski, Nepal",
    contributors: ["Aastha Ghimire", "Rabina Poudel", "Elvina Baral", "Upsana Thapa"],
    description: "An account of one classroom, just as Team 2 saw it: homework that looked right, tests that told a different story, and what that means for how learning outcomes are monitored.",
    path: "/projects/kaski-case-study",
  },
  {
    title: "Written worksheets or targeted questioning?",
    subtitle: "Two uses of the final ten minutes in a Grade 5 mathematics classroom in Nepal",
    contributors: ["Tol Prasad Kafle", "Mhigshang Yolmo Lo", "Dibyansh Shah"],
    description: "A pilot comparison across a six-day decimals unit: a whole-class worksheet versus targeted verbal questioning at the end of each lesson, with matched pairs, a blind-scored test, and an honest account of what the data can and cannot show.",
    path: "/projects/final-ten-minutes-case-study",
  },
]

// Winter Camp 2025 tracks
const winterTracks = [
  {
    id: "winter-english", number: "03", subject: "English", title: "Words Come Alive",
    description: "Grade 5 students at New Horizon, Butwal explored English through storytelling, creative writing, and guided reading. Sessions were built around a custom handbook, structured, illustrated, and designed to make language feel like play.",
    image: story, alt: "English track of the Shape Balapan Winter Camp", tags: ["English", "Storytelling", "Grade 5"], lead: "Ms. Aastha", dark: false, members: "Rojina, Prakriti",
  },
  {
    id: "winter-maths", number: "04", subject: "Mathematics", title: "Numbers in the Room",
    description: "Mathematics came off the page and into the room. Students went through challenges designed to show that maths is already embedded in the world around them, from fractions to measurements, with a twist of storytelling. Handbook-guided sessions kept learning structured and joyful.",
    image: maths, alt: "Maths track of the Shape Balapan Winter Camp", tags: ["Mathematics", "Hands-On", "Grade 5"], lead: "Sakul", dark: true, members: "Aayusha, Bipin (Advisor)",
  },
  {
    id: "winter-science", number: "05", subject: "Science", title: "Energy",
    description: "Students focused on the fundamentals of molecules, matter, and physical forces. They observed, hypothesised, and recorded, guided by handbooks that turned each session into a small scientific expedition.",
    image: Molecules, alt: "Science track of the Shape Balapan Winter Camp", tags: ["Science", "Molecules", "Grade 5"], lead: "Tol", dark: false, members: "Rahul, TR",
  },
]

// Outreach posts
const OUTREACH = [
  { image: Gyan, alt: "Festive Stories social media post", title: "Festive Stories", description: "Social media posts that bring festivals, cultural values, and heritage to young audiences, turning scrolling into storytelling.", tags: ["Culture", "Values", "Social Media"] },
  { image: air, alt: "Air pressure experiment demonstration", title: "Air Pressure Experiment", description: "Teaching students the fundamentals of air pressure and molecular behaviour through simple demonstrations they can replicate at home.", tags: ["Science", "Demonstration", "Curiosity"] },
]

// Structured data for search engines
const LD = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Shape Balapan projects",
    url: `${SITE}/projects`,
    hasPart: [
      {
        "@type": "Book",
        name: ebook.title,
        alternativeName: ebook.subtitle,
        author: ebook.authors.map((name) => ({ "@type": "Person", name })),
        url: `${SITE}/projects?section=ebook`,
      },
      ...caseStudies.map((study) => ({
        "@type": "Article",
        headline: study.title,
        description: study.subtitle,
        author: study.contributors.map((name) => ({ "@type": "Person", name })),
        url: `${SITE}${study.path}`,
      })),
    ],
  },
  crumbs([["Home", "/"], ["Projects", "/projects"]]),
]

// Copy-link helper
const SITE_URL = SITE
const useCopy = (getUrl) => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    const url = getUrl()
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt("Copy this link:", url)
    }
  }
  return [copied, copy]
}
// Use the real site address when testing on localhost
const shareOrigin = () => (["localhost", "127.0.0.1"].includes(window.location.hostname) ? SITE_URL : window.location.origin)

// Summer team card
const SummerCard = ({ team }) => {
  const { number, title, researchQuestion, description, tags, icon: Icon, dark } = team
  return (
    <article className={`project ${dark ? "project-dark" : "project-light"}`}>
      <header className="project-head">
        <span className="icon-dot">{number}</span>
        <div>
          <p className="kicker" style={{ color: dark ? "#DDA853" : "#27548A" }}>Team {number}</p>
          <h3 className="h3 big">{title}</h3>
        </div>
      </header>
      <blockquote className="rq">
        <Icon size={16} aria-hidden="true" />
        <p>“{researchQuestion}”</p>
      </blockquote>
      <p className="body">{description}</p>
      <div className="chips">{tags.map((t) => <Tag key={t} tone={dark ? "dark" : undefined}>{t}</Tag>)}</div>
    </article>
  )
}

// E-book card
const EbookSection = ({ book }) => {
  const [copied, copy] = useCopy(() => `${shareOrigin()}${window.location.pathname}?section=ebook`)
  return (
    <div className="ebook">
      <div className="ebook-cover">
        <img src={ebookCover} alt={`${book.title}: e-book cover`} loading="lazy" decoding="async" />
      </div>
      <div className="ebook-body">
        <p className="kicker" style={{ color: "#DDA853", margin: 0 }}>From Team 2 · Rethinking Assessment</p>
        <h3 className="h2" style={{ fontSize: "clamp(24px, 3.2vw, 34px)" }}>{book.title}</h3>
        <p style={{ color: "rgba(221,168,83,.9)", fontSize: 16 }}>{book.subtitle}</p>
        <p className="body" style={{ opacity: 0.8 }}>{book.description}</p>
        <div className="chips">{book.authors.map((n) => <Tag key={n} tone="dark">{n}</Tag>)}</div>
        <div className="btn-row">
          <a href={book.pdfHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <BookOpen size={16} aria-hidden="true" /> Read the E-Book <Download size={14} aria-hidden="true" />
          </a>
          <button type="button" className="btn btn-outline-light" onClick={copy}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
            {copied ? "Link copied" : "Copy share link"}
          </button>
        </div>
      </div>
    </div>
  )
}

// Case study card
const CaseStudyCard = ({ study }) => {
  const [copied, copy] = useCopy(() => `${shareOrigin()}${study.path}`)
  return (
    <article className="project project-light" style={{ marginBottom: 0 }}>
      <p className="kicker" style={{ color: "#27548A" }}>Team 2 · Rethinking Assessment</p>
      <h3 className="h2" style={{ fontSize: "clamp(24px, 3.2vw, 34px)", marginBottom: 8 }}>{study.title}</h3>
      <p style={{ fontSize: 16, opacity: 0.85, marginBottom: 16 }}>{study.subtitle}</p>
      <p className="body">{study.description}</p>
      <div className="chips" style={{ marginBottom: 24 }}>{study.contributors.map((n) => <Tag key={n}>{n}</Tag>)}</div>
      <div className="btn-row">
        <TopLink to={study.path} className="btn btn-gold">
          <FileText size={16} aria-hidden="true" /> Read the Case Study <ArrowRight size={14} aria-hidden="true" />
        </TopLink>
        <button type="button" className="btn btn-outline" onClick={copy}>
          {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
          {copied ? "Link copied" : "Copy share link"}
        </button>
      </div>
    </article>
  )
}

// Winter camp card
const WinterCard = ({ track }) => {
  const { number, subject, title, description, image, alt, tags, lead, members, dark } = track
  return (
    <article className={`winter ${dark ? "winter-dark" : "winter-light"}`}>
      <div className="winter-img">
        <img src={image} alt={alt} loading="lazy" decoding="async" />
        <span className="chip chip-gold">{subject}</span>
        <span className="winter-num" aria-hidden="true">{number}</span>
      </div>
      <div className="winter-body">
        <div>
          <h3 className="h3 big">{title}</h3>
          <p className="body">{description}</p>
          <div className="chips">{tags.map((t) => <Tag key={t} tone={dark ? "dark" : undefined}>{t}</Tag>)}</div>
        </div>
        <div className="credits">
          <b>Content Lead</b><span>{lead}</span>
          {members && (<><b>Team</b><span>{members}</span></>)}
        </div>
      </div>
    </article>
  )
}

// Projects page
const Projects = () => {
  const { hash, search } = useLocation()

  // Does the link ask for the e-book or case studies?
  const urlKey = `${search}|${hash}`
  const wantsEbook = (() => {
    const section = new URLSearchParams(search).get("section")
    const fromHash = decodeURIComponent((hash || "").slice(1))
    return ["ebook", "case-study"].includes(section || fromHash)
  })()

  const [program, setProgram] = useState("summer") // "summer" or "winter"
  const [summerProject, setSummerProject] = useState(wantsEbook ? "p2" : "p1")

  // If a share link is opened while already on this page, jump to Project 2
  const [lastUrlKey, setLastUrlKey] = useState(urlKey)
  if (urlKey !== lastUrlKey) {
    setLastUrlKey(urlKey)
    if (wantsEbook) {
      setProgram("summer")
      setSummerProject("p2")
    }
  }

  // Scroll to #ebook or #case-study, retrying briefly while images load
  useEffect(() => {
    const section = new URLSearchParams(search).get("section")
    const fromHash = decodeURIComponent((hash || window.location.hash).slice(1))
    const id = section || fromHash
    if (!id) return

    const scrollToTarget = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" })
    scrollToTarget()
    const interval = setInterval(scrollToTarget, 100)
    const stop = setTimeout(() => clearInterval(interval), 3000)

    // Stop as soon as the visitor scrolls or touches the page
    const cancel = () => { clearInterval(interval); clearTimeout(stop) }
    const events = ["wheel", "touchstart", "keydown", "pointerdown"]
    events.forEach((e) => window.addEventListener(e, cancel, { once: true, passive: true }))
    return () => {
      cancel()
      events.forEach((e) => window.removeEventListener(e, cancel))
    }
  }, [hash, search])

  return (
    <main className="sb">
      <Seo
        title="Projects: Summer Research Program, Winter Camp & E-Book | Shape Balapan"
        description="Shape Balapan's projects in Nepal: the 2026 summer research program, the 2025 winter camp, an assessment e-book and two classroom case studies."
        path="/projects"
        jsonLd={LD}
      />

      {/* Hero */}
      <section className="sb-section page-hero tone-navy grain dotgrid">
        <div className="glow" style={{ top: -90, right: -90, width: 340, height: 340, background: "#DDA853", opacity: 0.12 }} aria-hidden="true" />
        <div className="sb-wrap page-hero-grid">
          <div className="page-hero-copy">
            <Eyebrow label="Shape Balapan · IRD" dark />
            <h1 className="display up">Our<br /><span className="mark">Projects</span></h1>
            <Squiggle />
            <p className="lead">
              Every initiative at Shape Balapan is a small experiment in what school can feel like: joyful, curious, and grounded in the lives of Nepal's children.
            </p>
          </div>
          <div className="frame up" style={{ animationDelay: ".2s" }}>
            <div className="frame-img">
              <img src={heroImg} alt="Shape Balapan students and mentors working on a project" fetchPriority="high" decoding="async" />
            </div>
          </div>
        </div>
        <Wave color="#F5EEDC" />
      </section>

      {/* Program switch */}
      <section className="sb-section tone-canvas grain" style={{ paddingBottom: "clamp(24px, 4vw, 40px)" }}>
        <div className="sb-wrap">
          <Eyebrow label="Projects timeline" />
          <div className="tabs">
            <button type="button" className="tab" aria-pressed={program === "summer"} onClick={() => setProgram("summer")}>Summer 2026</button>
            <button type="button" className="tab" aria-pressed={program === "winter"} onClick={() => setProgram("winter")}>Winter Camp 2025</button>
          </div>
        </div>
      </section>

      {/* Summer 2026 (both programs stay in the page for search engines, the tab only hides one) */}
      <section className="sb-section tone-blue grain dotgrid" hidden={program !== "summer"}>
        <div className="tex" style={{ backgroundImage: `url(${Shapes})` }} aria-hidden="true" />
        <div className="glow" style={{ top: -90, right: -90, width: 380, height: 380, background: "#DDA853", opacity: 0.14 }} aria-hidden="true" />
        <div className="sb-wrap">
          <Eyebrow label="Current Program" dark />
          <h2 className="h2" style={{ marginBottom: 8 }}>Summer<br />2026</h2>
          <p style={{ fontSize: 15, opacity: 0.7, marginBottom: 16 }}>An 8-week research program: two teams, two questions, one shared goal.</p>
          <div className="leads">
            {[
              { label: "Team 1 Lead", name: "Ms. Aastha" },
              { label: "Team 2 Lead", name: "Sakul" },
              { label: "Outreach", name: "Mr. Laxman" },
              { label: "Peer Mentors", name: "Prakriti & Tol" },
            ].map(({ label, name }) => (
              <div key={label}><b>{label}</b><span>{name}</span></div>
            ))}
          </div>

          <div className="tabs" style={{ marginBottom: 28 }}>
            <button type="button" className="tab tab-sub" aria-pressed={summerProject === "p1"} onClick={() => setSummerProject("p1")}>Project 1</button>
            <button type="button" className="tab tab-sub" aria-pressed={summerProject === "p2"} onClick={() => setSummerProject("p2")}>Project 2</button>
          </div>

          <div hidden={summerProject !== "p1"}>
            <SummerCard team={summerTeams[0]} />
          </div>

          <div hidden={summerProject !== "p2"}>
            <SummerCard team={summerTeams[1]} />

            {/* E-book and case studies belong to Project 2 */}
            <div id="ebook" style={{ marginTop: 40, scrollMarginTop: 96 }}>
              <Eyebrow label="Team 2 Output" dark />
              <h3 className="h2" style={{ fontSize: "clamp(24px, 3.2vw, 34px)", marginBottom: 24 }}>The E-Book</h3>
              <EbookSection book={ebook} />
            </div>
            <div id="case-study" style={{ marginTop: 40, scrollMarginTop: 96 }}>
              <Eyebrow label="Team 2 Case Studies" dark />
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {caseStudies.map((study) => <CaseStudyCard key={study.path} study={study} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Winter Camp 2025 */}
      <section className="sb-section tone-blue grain dotgrid" hidden={program !== "winter"}>
        <div className="tex" style={{ backgroundImage: `url(${Shapes})` }} aria-hidden="true" />
        <div className="glow" style={{ top: -90, right: -90, width: 380, height: 380, background: "#DDA853", opacity: 0.14 }} aria-hidden="true" />
        <div className="sb-wrap">
          <Eyebrow label="Past Program" dark />
          <h2 className="h2" style={{ marginBottom: 8 }}>Winter<br />Camp 2025</h2>
          <p style={{ fontSize: 15, opacity: 0.7, marginBottom: 28 }}>Three subject tracks delivered to Grade 5 students at New Horizon School, Butwal.</p>
          <div className="grid-2" style={{ alignItems: "stretch", gap: 18, marginBottom: 36 }}>
            <div className="card card-navy card-row">
              <span className="icon-dot"><BookOpen size={17} aria-hidden="true" /></span>
              <div>
                <h3 className="h3" style={{ color: "#DDA853", fontSize: 16 }}>STEAM Experience</h3>
                <p className="body" style={{ fontSize: 15, opacity: 0.8 }}>Mathematics, English and Science (STEM) in a playful learning style.</p>
              </div>
            </div>
            <div className="card card-row" style={{ background: "rgba(245,238,220,.96)", color: "#183B4E" }}>
              <span className="icon-dot"><Snowflake size={17} aria-hidden="true" /></span>
              <div>
                <h3 className="h3" style={{ fontSize: 16 }}>EI & Camp Support</h3>
                <p className="body" style={{ fontSize: 15, opacity: 0.8 }}>Rojina led Emotional Intelligence sessions across the camp. Mr. Bipin provided essential support throughout.</p>
              </div>
            </div>
          </div>
          {winterTracks.map((t) => <WinterCard key={t.id} track={t} />)}
        </div>
      </section>

      {/* Outreach */}
      <section className="sb-section tone-navy grain dotgrid">
        <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
        <div className="sb-wrap">
          <SectionHead dark eyebrow="Outreach" title={<>Beyond<br />The Classroom</>} />
          <div className="grid-2" style={{ alignItems: "stretch", gap: 24 }}>
            {OUTREACH.map((p) => (
              <article key={p.title} className="outreach-card reveal">
                <img src={p.image} alt={p.alt} loading="lazy" decoding="async" />
                <div>
                  <h3 className="h3" style={{ fontSize: 20 }}>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="chips">{p.tags.map((t) => <Tag key={t} tone="dark">{t}</Tag>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Check out the team behind the projects" to="/team" label="Meet The Team" />
    </main>
  )
}

export default Projects