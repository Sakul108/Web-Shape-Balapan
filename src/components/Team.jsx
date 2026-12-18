import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { ArrowRight, BookOpen, Palette, Compass, Sparkles, RefreshCw, Star, Telescope } from "lucide-react"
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

// Which squad each person belongs to (drives the sticker colour and icon)
const SQUAD = {
  tol: "content", aayusha: "content", prakiti: "content", rabina: "content",
  rojina: "research", rahul: "research", tr: "research",
  sakul: "design", aastha: "founder", laxman: "advisor", bipin: "advisor",
}
const SQUADS = {
  content: { label: "Content Studio", color: "#27548A", Icon: BookOpen },
  research: { label: "Research & Field", color: "#4F8A55", Icon: Compass },
  design: { label: "Design & Digital", color: "#E0674F", Icon: Palette },
  founder: { label: "Founder", color: "#C98A1E", Icon: Sparkles },
  advisor: { label: "Advisor", color: "#183B4E", Icon: Telescope },
}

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
const BY_ID = Object.fromEntries(ALL.map((m) => [m.id, m]))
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

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Scroll to a member's leaf
const jumpTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "center" })
}

// Opens a member when the link has a #hash
const HashOpen = ({ onOpen }) => {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash || !BY_ID[hash.slice(1)]) return
    const id = hash.slice(1)
    const t = setTimeout(() => onOpen(id), 80)
    return () => clearTimeout(t)
  }, [hash]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

// "Who's that member?" quiz
const MemberGame = ({ onJump }) => {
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
  const verdict = score === ROUNDS ? "You know us by heart!" : score >= 4 ? "You know us well!" : score >= 2 ? "Getting to know us." : "Scroll up and meet the crew."

  return (
    <section className="sb-section tone-navy grain dotgrid" aria-label="Warm-up game: who's that member?">
      <div className="sb-wrap grid-2">
        <div>
          <Eyebrow label="Warm-up round" dark />
          <h2 className="h2" style={{ marginBottom: 16 }}>Who's that<br />member?</h2>
          <p className="body soft maxw">A hidden face, four names, one guess. Play a quick round, then scroll up to meet everyone properly.</p>
          <div className="pips" role="img" aria-label={`Round ${Math.min(i + 1, ROUNDS)} of ${ROUNDS}, score ${score}`} style={{ marginBottom: 10 }}>
            {Array.from({ length: ROUNDS }).map((_, n) => {
              const r = results[n]
              const has = r !== undefined
              const cls = has ? (r ? "ok" : "no") : n === i && !done ? "cur" : ""
              return <span key={n} aria-hidden="true" className={`pip ${cls}`}>{has ? (r ? "✓" : "✗") : ""}</span>
            })}
          </div>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#DDA853" }}>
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
                      <button type="button" className="link-arrow" onClick={() => onJump(round.p.id)} style={{ fontSize: 14 }}>
                        Open profile <ArrowRight size={13} aria-hidden="true" />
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

// A pinned polaroid card
const TILTS = [-2.2, 1.6, -1.1, 2.3, -1.7, 1.2, -2.5, 1.9]
const Card = ({ member, index = 0, lit }) => {
  const sq = SQUADS[SQUAD[member.id]]
  const Icon = sq.Icon
  return (
    <article
      id={member.id}
      className={`pg-card${lit ? " is-lit" : ""}`}
      style={{ "--r": `${TILTS[index % TILTS.length]}deg`, "--c": sq.color }}
    >
      <span className="pg-tape" aria-hidden="true" />
      <div className="pg-photo">
        <img src={member.image} alt={`${member.name}, ${member.role}`} loading="lazy" decoding="async" />
        <span className="pg-badge" aria-hidden="true"><Icon size={20} strokeWidth={2.4} /></span>
      </div>
      <div className="pg-body">
        <h3 className="pg-name">{member.name}</h3>
        <span className="pg-pill">{sq.label}</span>
        <p className="pg-role">{member.role}</p>
        <p className="pg-desc">{member.description}</p>
        <div className="chips">{member.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      </div>
    </article>
  )
}

// Big founder polaroid with a speech bubble
const Founder = ({ lit }) => {
  const sq = SQUADS.founder
  return (
    <article id={FOUNDER.id} className={`pg-founder${lit ? " is-lit" : ""}`} style={{ "--c": sq.color }}>
      <div className="pg-card pg-card-xl" style={{ "--r": "-2.5deg", "--c": sq.color }}>
        <span className="pg-tape" aria-hidden="true" />
        <div className="pg-photo">
          <img src={FOUNDER.image} alt={`${FOUNDER.name}, ${FOUNDER.role}`} decoding="async" />
          <span className="pg-badge" aria-hidden="true"><Star size={20} strokeWidth={2.4} /></span>
        </div>
        <p className="pg-caption">{FOUNDER.name}</p>
      </div>
      <div className="pg-bubble">
        <span className="pg-pill">{FOUNDER.role}</span>
        <h3 className="pg-xl">{FOUNDER.name}</h3>
        <p className="pg-desc pg-desc-lg">{FOUNDER.description}</p>
        <div className="chips">{FOUNDER.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      </div>
    </article>
  )
}

// Scattered doodles
const Doodles = () => (
  <>
    <svg className="pg-doodle d1" width="54" height="54" viewBox="0 0 24 24" fill="#DDA853" aria-hidden="true"><path d="M12 1l3 7 7 .6-5.3 4.7 1.7 7.2L12 16.8 5.6 20.5l1.7-7.2L2 8.6 9 8z" /></svg>
    <svg className="pg-doodle d2" width="90" height="30" viewBox="0 0 90 30" fill="none" stroke="#E0674F" strokeWidth="5" strokeLinecap="round" aria-hidden="true"><path d="M4 18 q11 -18 22 0 t22 0 t22 0 t18 0" /></svg>
    <svg className="pg-doodle d3" width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#27548A" strokeWidth="5" aria-hidden="true"><circle cx="23" cy="23" r="16" /></svg>
    <svg className="pg-doodle d4" width="40" height="40" viewBox="0 0 24 24" fill="#6F9A6B" aria-hidden="true"><path d="M12 1l3 7 7 .6-5.3 4.7 1.7 7.2L12 16.8 5.6 20.5l1.7-7.2L2 8.6 9 8z" /></svg>
    <svg className="pg-doodle d5" width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="#183B4E" strokeWidth="4" strokeLinecap="round" aria-hidden="true"><path d="M8 8 L52 52 M52 8 L8 52" /></svg>
  </>
)

const CSS = `
.pg{--navy:#183B4E;position:relative;overflow:hidden;color:var(--navy);background-color:#F5EEDC;background-image:radial-gradient(rgba(24,59,78,.13) 1.6px,transparent 1.8px);background-size:26px 26px}
.pg + .pg{border-top:3px dashed rgba(24,59,78,.18)}
.pg-head{position:relative;text-align:center;max-width:640px;margin:0 auto 44px}
.pg-head p{margin:12px auto 0}
.pg-sticker{display:inline-block;margin-bottom:12px;padding:6px 16px;border-radius:999px;background:#DDA853;color:var(--navy);font-weight:800;font-size:14px;transform:rotate(-3deg)}
.pg-doodle{position:absolute;pointer-events:none;animation:pg-bob 5s ease-in-out infinite}
.d1{top:32px;left:5%}.d2{top:70px;right:6%;animation-delay:-1.5s}.d3{top:48%;left:2%;animation-delay:-3s}.d4{top:62%;right:3%;animation-delay:-2s}.d5{bottom:40px;left:8%;opacity:.5;animation-delay:-4s}
@keyframes pg-bob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-12px) rotate(8deg)}}

.pg-grid{position:relative;display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:44px 30px;padding-top:12px}
.pg-card{position:relative;padding:14px 14px 20px;background:#fff;border-radius:10px;box-shadow:0 14px 28px rgba(24,59,78,.18),0 2px 0 rgba(24,59,78,.08);transform:rotate(var(--r));transition:transform .25s ease,box-shadow .25s ease;display:flex;flex-direction:column}
.pg-card:hover{transform:rotate(0) translateY(-6px) scale(1.015);box-shadow:0 22px 36px rgba(24,59,78,.24)}
.pg-tape{position:absolute;top:-14px;left:50%;width:96px;height:28px;margin-left:-48px;background:var(--c);opacity:.8;transform:rotate(-4deg);border-radius:3px;z-index:2;box-shadow:0 2px 4px rgba(0,0,0,.12)}
.pg-photo{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:6px;background:#E8E1CE}
.pg-photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 20%}
.pg-badge{position:absolute;right:10px;bottom:10px;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--c);color:#fff;border:3px solid #fff;transform:rotate(8deg);box-shadow:0 3px 8px rgba(0,0,0,.25)}
.pg-body{display:flex;flex-direction:column;gap:8px;padding:16px 4px 0}
.pg-name{margin:0;font-size:24px;line-height:1.15;font-weight:900;color:var(--navy)}
.pg-pill{align-self:flex-start;padding:4px 12px;border-radius:999px;background:var(--c);color:#fff;font-size:13px;font-weight:800;line-height:1.3}
.pg-role{margin:0;font-size:15px;font-weight:700;color:var(--c)}
.pg-desc{margin:0;font-size:15px;line-height:1.65;color:var(--navy);opacity:.9}
.pg-caption{margin:12px 0 0;text-align:center;font-size:22px;font-weight:900;color:var(--navy)}
.pg-card.is-lit,.pg-founder.is-lit .pg-card{animation:pg-wiggle .9s ease-in-out 2;outline:4px solid #DDA853;outline-offset:4px}
@keyframes pg-wiggle{0%,100%{transform:rotate(var(--r))}25%{transform:rotate(calc(var(--r) + 3deg)) scale(1.03)}75%{transform:rotate(calc(var(--r) - 3deg)) scale(1.03)}}

.pg-founder{position:relative;display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:48px;align-items:center;max-width:980px;margin:0 auto}
.pg-card-xl{padding:18px 18px 16px}
.pg-bubble{position:relative;padding:32px;border-radius:32px;background:#fff;border:3px solid var(--navy);box-shadow:8px 8px 0 var(--c);display:flex;flex-direction:column;gap:14px}
.pg-bubble::before{content:"";position:absolute;left:-16px;top:56px;width:28px;height:28px;background:#fff;border-left:3px solid var(--navy);border-bottom:3px solid var(--navy);transform:rotate(45deg)}
.pg-xl{margin:0;font-size:clamp(30px,4vw,46px);line-height:1.05;font-weight:900;color:var(--navy)}
.pg-desc-lg{font-size:17px}

.pg-crew{background-color:#EAF0DC}
.pg-stars{background-color:#E6EEF6}

@media (max-width:820px){
  .pg-founder{grid-template-columns:1fr;gap:36px;max-width:440px}
  .pg-bubble::before{left:50%;top:-16px;margin-left:-14px;border-left:3px solid var(--navy);border-top:3px solid var(--navy);border-bottom:0;transform:rotate(45deg)}
  .pg-bubble{padding:26px 22px;box-shadow:6px 6px 0 var(--c)}
}
@media (max-width:600px){
  .pg-grid{grid-template-columns:1fr;gap:42px;max-width:400px;margin:0 auto}
  .pg-card{--r:0deg;transform:rotate(calc(var(--r) / 2))}
  .pg-name{font-size:26px}
  .pg-doodle{opacity:.45}
  .d3,.d5{display:none}
}
@media (prefers-reduced-motion:reduce){
  .pg-doodle,.pg-card.is-lit,.pg-founder.is-lit .pg-card{animation:none}
  .pg-card{transition:none}
  .pg-card:hover{transform:rotate(var(--r))}
}
`

// Team page
const Team = () => {
  const [lit, setLit] = useState(null)
  const timer = useRef(null)
  const spot = (id) => {
    if (!BY_ID[id]) return
    jumpTo(id)
    setLit(id)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLit(null), 2200)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <main className="sb">
      <HashOpen onOpen={spot} />
      <Seo
        title="Meet the Team | Shape Balapan: Educators & Researchers in Nepal"
        description="Meet the educators, researchers and designers behind Shape Balapan, working to bring play-based learning into Nepal's primary schools."
        path="/team"
        jsonLd={LD}
      />
      <style>{CSS}</style>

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
      <section className="sb-section pg">
        <Doodles />
        <div className="sb-wrap">
          <div className="pg-head">
            <span className="pg-sticker">Say hi!</span>
            <h2 className="h2">The one who started it</h2>
          </div>
          <Founder lit={lit === FOUNDER.id} />
        </div>
      </section>

      {/* Core members */}
      <section className="sb-section pg pg-crew">
        <div className="sb-wrap">
          <div className="pg-head">
            <h2 className="h2">The core crew</h2>
            <p className="body soft">Pinned up, taped down and ready to say hello. Each colour is a squad.</p>
          </div>
          <div className="pg-grid">
            {BOARD.map((m, i) => <Card key={m.id} member={m} index={i} lit={lit === m.id} />)}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section className="sb-section pg pg-stars">
        <div className="sb-wrap">
          <div className="pg-head">
            <h2 className="h2">Guest stars from far away</h2>
            <p className="body soft">Our advisors send outreach and fresh ideas from Tsinghua and Germany.</p>
          </div>
          <div className="pg-grid" style={{ maxWidth: 640, margin: "0 auto" }}>
            {ADVISORS.map((m, i) => <Card key={m.id} member={m} index={i + 3} lit={lit === m.id} />)}
          </div>
        </div>
      </section>

      <MemberGame onJump={spot} />

      <CtaBand title="Why do we do this?" sub="Read the full vision." to="/vision" label="Check our vision" />
    </main>
  )
}

export default Team