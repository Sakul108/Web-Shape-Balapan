import { Shield, Users, Search, Globe, Lock } from "lucide-react"
import "../styles/sb.css"
import Seo from "../components/Seo"
import { SITE, crumbs } from "../components/seoData"
import { Eyebrow, Squiggle, Wave, CtaBand } from "../components/ui"
import Shapes from "../assets/images/Theme.webp"
import heroImg from "../assets/images/Vision.webp"

// Where the hero photo is cropped
const HERO_FOCUS = "center 70%"

// The five values
const values = [
  { Icon: Shield, title: "Emotional Safety as a Foundation for Learning", body: "We believe children learn best in classrooms where they feel emotionally safe, and we are committed to supporting educators in creating those spaces." },
  { Icon: Users, title: "Collaborative Inquiry", body: "We enter schools and communities as learners first and collaborators second, honoring educators' lived experience as essential knowledge rather than data to be extracted." },
  { Icon: Search, title: "Curiosity over Criticism", body: "We approach the gap between policy and practice not with judgment but with genuine inquiry, seeking to understand the systemic and contextual factors that shape what happens inside classrooms." },
  { Icon: Globe, title: "Contextual Relevance", body: "We believe that local knowledge is not supplementary to academic research but central to it. Culturally and contextually grounded curricula lead to stronger retention and more meaningful learning." },
  { Icon: Lock, title: "Ethical Engagement with Children and Communities", body: "We protect the identities of all research participants, and we are committed to returning our findings to the schools and communities that made the research possible, ensuring that knowledge flows both ways." },
]

// Structured data for search engines
const LD = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Our Vision",
    url: `${SITE}/vision`,
    about: { "@id": `${SITE}/#org` },
  },
  crumbs([["Home", "/"], ["Our Vision", "/vision"]]),
]

const Vision = () => (
  <main className="sb">
    <Seo
      title="Our Vision & Mission | Shape Balapan"
      description="Shape Balapan's mission is to bridge policymakers and educators and bring play-based pedagogy into Nepal's elementary schools through research and work with children."
      path="/vision"
      jsonLd={LD}
    />

    {/* Hero */}
    <section className="sb-section page-hero tone-navy grain dotgrid">
      <div className="glow" style={{ top: -90, right: -90, width: 340, height: 340, background: "#DDA853", opacity: 0.12 }} aria-hidden="true" />
      <div className="sb-wrap page-hero-grid">
        <div className="page-hero-copy">
          <Eyebrow label="Shape Balapan" dark />
          <h1 className="display up">Our<br /><span className="mark">Vision</span></h1>
          <Squiggle />
          <p className="lead">
            A Nepal where every child's curiosity is met with joy, and every classroom is a space where learning through play is not the exception but the norm.
          </p>
        </div>
        <div className="frame up" style={{ animationDelay: ".2s" }}>
          <div className="frame-img">
            <img src={heroImg} alt="Children in a Shape Balapan classroom, learning through play" fetchPriority="high" decoding="async" style={{ objectPosition: HERO_FOCUS }} />
          </div>
        </div>
      </div>
      <Wave color="#F5EEDC" />
    </section>

    {/* Mission */}
    <section className="sb-section tone-canvas grain">
      <div className="glow" style={{ top: -90, right: -90, width: 320, height: 320, background: "#27548A", opacity: 0.1 }} aria-hidden="true" />
      <div className="sb-wrap">
        <Eyebrow label="Mission Statement" />
        <h2 className="h2" style={{ marginBottom: 28 }}>What We're<br />Here to Do</h2>
        <div className="mission">
          <div className="tex" style={{ backgroundImage: `url(${Shapes})` }} aria-hidden="true" />
          <p style={{ position: "relative", zIndex: 1 }}>
            To bridge the gap between policymakers and educators by working toward the integration of play-based pedagogy into Nepal's elementary schools to aid conventional instructional methods. We do this by conducting both primary and secondary research on educational policies and working with primary school students to evaluate the outcomes of experiential learning.
          </p>
        </div>
        <p className="mini" style={{ color: "#27548A", opacity: 1 }}>The scope of our research</p>
        <div className="grid-2" style={{ alignItems: "stretch", gap: 20 }}>
          {[
            { tag: "Pedagogy", body: "Evaluating the cognitive impact on learning through play-based pedagogy at primary schools in Nepal and the assessment methods used by teachers across the world." },
            { tag: "Policy", body: "Examining the alignment between national education directives and street-level practice through mechanisms of policy transmission and the lived realities of educators and students." },
          ].map(({ tag, body }) => (
            <article key={tag} className="card card-soft reveal">
              <span className="chip chip-gold" style={{ marginBottom: 14 }}>{tag}</span>
              <p className="body soft" style={{ marginTop: 12 }}>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="sb-section tone-blue grain dotgrid">
      <div className="tex" style={{ backgroundImage: `url(${Shapes})` }} aria-hidden="true" />
      <div className="glow" style={{ bottom: -90, right: -90, width: 380, height: 380, background: "#DDA853", opacity: 0.16 }} aria-hidden="true" />
      <div className="sb-wrap">
        <Eyebrow label="What We Stand For" dark />
        <h2 className="h2" style={{ marginBottom: "clamp(26px, 5vw, 48px)" }}>Our<br />Values</h2>
        <div className="grid-2" style={{ alignItems: "stretch", gap: 18 }}>
          {values.map(({ Icon, title, body }, i) => (
            <article key={title} className="value reveal">
              <span className="icon-dot" style={{ width: 48, height: 48 }}><Icon size={18} strokeWidth={2.2} aria-hidden="true" /></span>
              <div>
                <span className="value-num">0{i + 1}</span>
                <h3 className="h3">{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <CtaBand title="Want to see our work in action?" to="/projects" label="Check out our projects" />
  </main>
)

export default Vision