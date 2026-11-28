import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { ArrowRight, FlaskConical, Sigma, BookOpen, Palette, HeartHandshake, Compass, Sparkles, RefreshCw } from "lucide-react"
import "../styles/sb.css"
import Seo from "../components/Seo"
import { SITE, crumbs } from "../components/seoData"
import { Eyebrow, Squiggle, Wave, Tag, CtaBand } from "../components/ui"
import Aasthadi from "../assets/images/members/Aastha.webp"
import Sakul from "../assets/images/members/Sakul.webp"
import Rahul from "../assets/images/members/Rahul.webp"
import Rojina from "../assets/images/members/Rojina.webp"
import Aayusha from "../assets/images/members/Aayusha.webp"
import TR from "../assets/images/members/TR.webp"
import Tol from "../assets/images/members/Tolz.webp"
import Prakiti from "../assets/images/members/Prakriti.webp"
import Rabina from "../assets/images/members/Rabina.webp"
import Laxman from "../assets/images/members/Laxman.webp"
import Bipin from "../assets/images/members/Bipin.webp"
import heroImg from "../assets/images/Team.webp"

// Where the hero photo is cropped
const HERO_FOCUS = "center 70%"

// Founder
const FOUNDER = {
  id: "aastha", name: "Aastha Ghimire", role: "Founder & Team Lead", image: Aasthadi,
  description: "The founding force behind Shape Balapan, Aastha, majoring in Educational Studies and Psychology at Colgate University, built this organisation from a deep conviction that Nepal's children deserve joyful, curiosity-driven classrooms. She sets the vision, drives the research agenda, and holds the team together.",
  tags: ["Organisation Vision", "Research Direction", "Community Leadership"],
}

// Core members
const BOARD = [
  { id: "sakul", name: "Sakul Khatri", role: "Web & Graphics", image: Sakul, description: "Sakul is the creative and technical backbone of Shape Balapan: creating its posters and social media posts, designing its visual identity, building its website, and leading project execution on the ground. His 10+ Instagram posts in total have passed 42K+ views.", tags: ["Design & Branding", "Web Development", "Project Leadership"] },
  { id: "tol", name: "Tol Prasad Kafle", role: "Science Content Designer", image: Tol, description: "An experienced educator and active tutor, Tol brings deep institutional knowledge to the team. His dual role on the ground and in policy circles makes him an indispensable bridge between theory and practice. He also serves as a project leader assisting in different initiatives.", tags: ["Science Content", "Classroom Tutoring", "Education Policy"] },
  { id: "rojina", name: "Rojina Paudel", role: "Emotional Intelligence Researcher", image: Rojina, description: "Currently at Soka University, Rojina brings a values-driven perspective rooted in humanistic education. She focuses on the emotional dimensions of play-based learning. She also assists in handling social media.", tags: ["EI Research", "Student Engagement", "Field Research"] },
  { id: "prakiti", name: "Prakiti Bhetwal", role: "English Content Designer", image: Prakiti, description: "Driven by curiosity about child development, Prakiti crafts English language content that sparks imagination and builds literacy through storytelling and play. She also leads in multiple projects.", tags: ["English Content", "Curriculum Design", "Project Leadership"] },
  { id: "rabina", name: "Rabina Poudel", role: "English Content Designer", image: Rabina, description: "Rabina supports the team's English content efforts and documentation, ensuring research findings and learning materials reach the communities that inspired them. She was able to share her classroom experience through a case study after teaching primary students in Pokhara.", tags: ["English Content", "Documentation", "Knowledge Sharing"] },
  { id: "rahul", name: "Rahul Khadkathoki", role: "Organizer & Researcher", image: Rahul, description: "An engineering student whose analytical mindset contributes to designing measurable learning outcomes and evidence-based assessments within the team's research frameworks. He is also a Fulbright OF'27 Fellow.", tags: ["Research", "Event Organization", "Outcomes Assessment"] },
  { id: "aayusha", name: "Aayusha Acharya", role: "Math Content Designer", image: Aayusha, description: "Aayusha designs playful, hands-on mathematics content that makes numbers feel like an adventure rather than a chore.", tags: ["Math Content", "Curriculum Design", "Play-Based Learning"] },
  { id: "tr", name: "TR Pandit", role: "Organizer & Researcher", image: TR, description: "A passionate student committed to educational equity, TR actively participates in fieldwork and community outreach, helping translate research insights into relatable narratives.", tags: ["Community Outreach", "Field Research", "Student Advocacy"] },
]

// Advisors
const ADVISORS = [
  { id: "laxman", name: "Laxman Bista", role: "Advisor & Outreach", image: Laxman, description: "Having completed his undergraduate studies at Dartmouth College, Laxman is now a Tsinghua Scholar. His international academic experience makes him an invaluable advisor for outreach and comparative education.", tags: ["Comparative Education", "International Outreach", "Policy Analysis"] },
  { id: "bipin", name: "Bipin Pandey", role: "Advisor & Outreach", image: Bipin, description: "Currently based in Germany pursuing advanced STEM studies, Bipin advises on integrating science and technology into play-based learning frameworks, offering a global perspective on STEM pedagogy.", tags: ["STEM Education", "Global Perspective", "Outreach"] },
]

// Four squads
const SQUADS = [
  { title: "Content Studio", Icon: BookOpen, blurb: "Turns ideas into play-based lessons in science, math and English.", people: ["Tol Prasad Kafle", "Aayusha Acharya", "Prakiti Bhetwal", "Rabina Poudel"] },
  { title: "Research & Field", Icon: Compass, blurb: "Takes the questions into classrooms and measures what works.", people: ["Rojina Paudel", "Rahul Khadkathoki", "TR Pandit"] },
  { title: "Design & Digital", Icon: Palette, blurb: "Gives Shape Balapan its look: posters, social posts and its home on the web.", people: ["Sakul Khatri"] },
  { title: "Vision & Guidance", Icon: Sparkles, blurb: "Sets the direction and brings in outside perspective.", people: ["Aastha Ghimire", "Laxman Bista", "Bipin Pandey"] },
]

// One-line hints shown in the quiz
const HINTS = {
  aastha: "Sets the vision and drives the research agenda.",
  sakul: "Creates our posters and posts, and built our website.",
  tol: "An educator who bridges the classroom and policy.",
  rojina: "Studies the emotional side of play-based learning.",
  rahul: "Designs measurable, evidence-based learning outcomes.",
  aayusha: "Makes numbers feel like an adventure.",
  tr: "Takes research into the field and the community.",
  prakiti: "Builds literacy through story and play.",
  rabina: "Makes sure learning reaches the communities behind it.",
  laxman: "Advises on outreach and comparative education.",
  bipin: "Advises on bringing STEM into play-based learning.",
}

const ALL = [FOUNDER, ...BOARD, ...ADVISORS]
const PEOPLE = ALL.map((m) => ({ id: m.id, name: m.name, role: m.role, src: m.image, hint: HINTS[m.id] }))

// Structured data for search engines
const LD = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Shape Balapan team",
    itemListElement: ALL.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Person", name: m.name, jobTitle: m.role, url: `${SITE}/team#${m.id}`, worksFor: { "@id": `${SITE}/#org` } },
    })),
  },
  crumbs([["Home", "/"], ["Team", "/team"]]),
]

// Quiz helpers
const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const ROUNDS = 6
const newGame = () =>
  shuffle(PEOPLE).slice(0, ROUNDS).map((p) => ({
    p,
    opts: shuffle([p, ...shuffle(PEOPLE.filter((x) => x.id !== p.id)).slice(0, 3)]),
  }))

// Scroll to a member's card
const jumpTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" })
}

// Icon that matches a member's role
const RoleIcon = ({ role, size = 22 }) => {
  const r = role.toLowerCase()
  const props = { size, color: "#183B4E", strokeWidth: 2.2, "aria-hidden": true }
  if (r.includes("founder")) return <Sparkles {...props} />
  if (r.includes("science")) return <FlaskConical {...props} />
  if (r.includes("math")) return <Sigma {...props} />
  if (r.includes("english")) return <BookOpen {...props} />
  if (r.includes("web")) return <Palette {...props} />
  if (r.includes("emotional")) return <HeartHandshake {...props} />
  return <Compass {...props} />
}

// Scrolls to #member when the link has a hash
const HashScroll = () => {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (!el) return
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const id = setTimeout(() => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }), 60)
    return () => clearTimeout(id)
  }, [hash])
  return null
}

// "Who's that member?" quiz
const MemberGame = () => {
  const [game, setGame] = useState(newGame)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [results, setResults] = useState([])

  const score = results.filter(Boolean).length
  const done = i >= ROUNDS
  const round = done ? null : game[i]
  const revealed = picked !== null
  const right = revealed && picked === round.p.id

  const pick = (id) => {
    if (revealed) return
    setPicked(id)
    setResults((r) => [...r, id === round.p.id])
  }
  const next = () => { setPicked(null); setI((n) => n + 1) }
  const again = () => { setGame(newGame()); setI(0); setPicked(null); setResults([]) }
  const verdict = score === ROUNDS ? "You know us by heart!" : score >= 4 ? "You know us well!" : score >= 2 ? "Getting to know us." : "Scroll down and meet the team."

  return (
    <section className="sb-section tone-canvas grain" aria-label="Warm-up game: who's that member?">
      <div className="sb-wrap grid-2">
        <div>
          <Eyebrow label="Warm-up round" />
          <h2 className="h2" style={{ marginBottom: 16 }}>Who's that<br />member?</h2>
          <p className="body soft maxw">A hidden face, four names, one guess. Play a quick round, then meet everyone properly below.</p>
          <div className="pips" role="img" aria-label={`Round ${Math.min(i + 1, ROUNDS)} of ${ROUNDS}, score ${score}`} style={{ marginBottom: 10 }}>
            {Array.from({ length: ROUNDS }).map((_, n) => {
              const r = results[n]
              const has = r !== undefined
              const cls = has ? (r ? "ok" : "no") : n === i && !done ? "cur" : ""
              return <span key={n} aria-hidden="true" className={`pip ${cls}`}>{has ? (r ? "✓" : "✗") : ""}</span>
            })}
          </div>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#27548A" }}>
            {done ? "Round complete" : `Round ${i + 1} of ${ROUNDS}`} · Score {score}
          </p>
        </div>

        <div className="game" aria-live="polite">
          {!done ? (
            <div className="mg-grid">
              <div className={`mg-photo${revealed ? "" : " veiled"}`}>
                <img src={round.p.src} alt={revealed ? round.p.name : "A hidden team member"} />
                <div className="mg-q" aria-hidden="true" style={{ opacity: revealed ? 0 : 1 }}>?</div>
              </div>
              <div className="mg-body">
                <p className="game-label" style={{ marginBottom: 0 }}>{revealed ? (right ? "Correct!" : "Not quite") : "Who's that member?"}</p>
                {round.opts.map((o) => {
                  const isRight = o.id === round.p.id
                  const isPicked = o.id === picked
                  const mark = revealed ? (isRight ? "✓ " : isPicked ? "✗ " : "") : ""
                  const cls = revealed ? (isRight ? "right" : isPicked ? "wrong" : "dim") : ""
                  return (
                    <button key={o.id} type="button" className={`opt opt-text ${cls}`} onClick={() => pick(o.id)} disabled={revealed}>
                      {mark}{o.name}
                    </button>
                  )
                })}
                {revealed && (
                  <div>
                    <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, color: "#DDA853" }}>{round.p.role}</p>
                    <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: 1.6, opacity: 0.88 }}>{round.p.hint}</p>
                    <div className="btn-row">
                      <button type="button" className="btn btn-gold" onClick={next} style={{ minHeight: 44, fontSize: 14 }}>{i === ROUNDS - 1 ? "See my score" : "Next face"}</button>
                      <button type="button" className="link-arrow" onClick={() => jumpTo(round.p.id)} style={{ fontSize: 14 }}>
                        Jump to profile <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="game-end">
              <p className="game-label">Your score</p>
              <p className="score" style={{ marginBottom: 8 }}>{score} / {ROUNDS}</p>
              <p style={{ margin: "0 0 24px", fontSize: 18, fontWeight: 700, color: "#DDA853" }}>{verdict}</p>
              <button type="button" className="btn btn-outline-light" onClick={again}><RefreshCw size={15} aria-hidden="true" /> Play again</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// Photo, or initials if there is no image
const Photo = ({ image, name }) =>
  image ? (
    <img src={image} alt={name} loading="lazy" decoding="async" />
  ) : (
    <div style={{ height: "100%", display: "grid", placeItems: "center", color: "#DDA853", fontWeight: 900, fontSize: 40 }}>
      {name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
    </div>
  )

// Large founder card
const FounderCard = ({ member }) => (
  <article className="founder" id={member.id}>
    <div className="founder-ph">
      <img src={member.image} alt={`${member.name}, ${member.role}`} decoding="async" />
    </div>
    <div className="founder-body">
      <span className="chip chip-gold role">{member.role}</span>
      <h3 className="h2" style={{ fontSize: "clamp(26px, 3.4vw, 42px)" }}>{member.name}</h3>
      <Squiggle width={64} />
      <p className="body" style={{ opacity: 0.86, maxWidth: 540 }}>{member.description}</p>
      <div className="chips">{member.tags.map((t) => <Tag key={t} tone="dark">{t}</Tag>)}</div>
    </div>
  </article>
)

// Card for core members and advisors
const MemberCard = ({ member, dark = false }) => (
  <article className={`member reveal${dark ? " member-dark" : ""}`} id={member.id}>
    <div className="member-ph">
      <Photo image={member.image} name={member.name} />
      <span className="member-badge"><RoleIcon role={member.role} /></span>
    </div>
    <div className="member-body">
      <h3 className="h3">{member.name}</h3>
      <span className={`chip ${dark ? "" : "chip-gold"} role`} style={dark ? { background: "transparent", color: "#DDA853", borderColor: "rgba(221,168,83,.5)" } : undefined}>{member.role}</span>
      <p className="body">{member.description}</p>
      <div className="chips">{member.tags.map((t) => <Tag key={t} tone={dark ? "dark" : undefined}>{t}</Tag>)}</div>
    </div>
  </article>
)

// Team page
const Team = () => (
  <main className="sb">
    <HashScroll />
    <Seo
      title="Meet the Team | Shape Balapan: Educators & Researchers in Nepal"
      description="Meet the educators, researchers and designers behind Shape Balapan, working to bring play-based learning into Nepal's primary schools."
      path="/team"
      jsonLd={LD}
    />

    {/* Hero */}
    <section className="sb-section page-hero tone-navy grain dotgrid">
      <div className="glow" style={{ top: -90, right: -90, width: 340, height: 340, background: "#DDA853", opacity: 0.12 }} aria-hidden="true" />
      <div className="sb-wrap page-hero-grid">
        <div className="page-hero-copy">
          <Eyebrow label="Shape Balapan" dark />
          <h1 className="display up">Meet<br /><span className="mark">Our Team</span></h1>
          <Squiggle />
          <p className="lead">
            Researchers, educators, and passionate students united by one belief: every child in Nepal deserves a classroom where curiosity is celebrated.
          </p>
        </div>
        <div className="frame up" style={{ animationDelay: ".2s" }}>
          <div className="frame-img">
            <img src={heroImg} alt="The Shape Balapan team" fetchPriority="high" decoding="async" style={{ objectPosition: HERO_FOCUS }} />
          </div>
        </div>
      </div>
      <Wave color="#F5EEDC" />
    </section>

    {/* Founder */}
    <section className="sb-section tone-canvas grain">
      <div className="sb-wrap">
        <div className="sec-head">
          <Eyebrow label="Founding" />
          <h2 className="h2">Founder</h2>
        </div>
        <FounderCard member={FOUNDER} />
      </div>
    </section>

    {/* Squads */}
    <section className="sb-section tone-navy grain dotgrid">
      <div className="glow" style={{ top: -90, left: -90, width: 320, height: 320, background: "#DDA853", opacity: 0.1 }} aria-hidden="true" />
      <div className="sb-wrap">
        <div className="sec-head">
          <Eyebrow label="How we work together" dark />
          <h2 className="h2">Four squads, one mission</h2>
        </div>
        <div className="grid-cards">
          {SQUADS.map(({ title, Icon, blurb, people }) => (
            <article key={title} className="card card-glass squad reveal">
              <span className="icon-dot"><Icon size={18} strokeWidth={2.2} aria-hidden="true" /></span>
              <h3 className="h3" style={{ color: "#DDA853", margin: 0, fontSize: 19 }}>{title}</h3>
              <p className="body soft" style={{ fontSize: 15 }}>{blurb}</p>
              <div className="chips" style={{ marginTop: "auto" }}>{people.map((n) => <span key={n}>{n}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <MemberGame />

    {/* Core members */}
    <section className="sb-section tone-paper grain">
      <div className="sb-wrap">
        <div className="sec-head">
          <Eyebrow label="The Core Group" />
          <h2 className="h2">Core Members</h2>
        </div>
        <div className="member-grid">
          {BOARD.map((m) => <MemberCard key={m.id} member={m} />)}
        </div>
      </div>
    </section>

    {/* Advisors */}
    <section className="sb-section tone-blue grain dotgrid">
      <div className="glow" style={{ bottom: -100, right: -100, width: 360, height: 360, background: "#DDA853", opacity: 0.1 }} aria-hidden="true" />
      <div className="sb-wrap">
        <div className="sec-head">
          <Eyebrow label="Outreach & Guidance" dark />
          <h2 className="h2">Advisors</h2>
        </div>
        <div className="member-grid">
          {ADVISORS.map((m) => <MemberCard key={m.id} member={m} dark />)}
        </div>
      </div>
    </section>

    <CtaBand title="Why do we do this?" sub="Read the full vision." to="/vision" label="Check our vision" />
  </main>
)

export default Team