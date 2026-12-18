import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowRight, BookOpen, Landmark, Leaf, RefreshCw, Search, Shield, Users, X, ChevronLeft, ChevronRight } from "lucide-react"
import "../styles/sb.css"
import Seo from "../components/Seo"
import { SITE } from "../components/seoData"
import { TopLink, Eyebrow, Squiggle, SectionHead, CtaBand } from "../components/ui"
import img from "../assets/images/Header.webp"
import play from "../assets/images/seek.webp"
import texture from "../assets/images/texture.webp"
import Shapes from "../assets/images/Shapes.webp"
import image from "../assets/images/Maths.webp"
import New from "../assets/images/New.webp"
import Smiles from "../assets/images/Smiles.webp"
import Happy from "../assets/images/Happy.webp"
import Joy from "../assets/images/Joy.webp"
import Moment from "../assets/images/Moment.webp"
import Chess from "../assets/images/Chess.webp"

// Where the hero photo is cropped
const HERO_FOCUS = "center 35%"

// Gallery photos
const GALLERY = [
  { src: play, alt: "Children doing crafts at a Shape Balapan session" },
  { src: image, alt: "Kids learning mathematics with Shape Balapan" },
  { src: Smiles, alt: "Students smiling in class" },
  { src: New, alt: "Student with a playful smile during a Shape Balapan activity" },
  { src: Happy, alt: "Happy students at a Shape Balapan classroom session" },
  { src: Moment, alt: "A candid moment from a Shape Balapan session" },
  { src: Joy, alt: "Students sharing a joyful moment while learning" },
  { src: Chess, alt: "Students playing chess during a Shape Balapan session" },
]

// Journey milestones
const TIMELINE = [
  { when: "2025", title: "Shape Balapan begins", text: "Founded by Aastha Ghimire, inspired by game-based learning models." },
  { when: "Winter 2025", title: "Winter Camp", text: "A camp built around Maths, Science, English and Emotional Learning." },
  { when: "Summer 2026", title: "Summer project", text: "Two teams diving deep into the field of education" },
  { when: "Today", title: "300+ students, 8+ projects", text: "From simple sessions into full educational materials." },
  { when: "Next", title: "Scaling up", text: "Research into policy alignment and a wider reach across primary schools." },
]

// Pattern game data
const PLAY_COLORS = { c: "#DDA853", s: "#F5EEDC", t: "#8DB4E2", d: "#E8A5A0" }
const PLAY_NAMES = { c: "circle", s: "square", t: "triangle", d: "diamond" }
const LEVELS = [
  { seq: ["c", "s", "c", "s", "c"], answer: "s", options: ["t", "s", "c", "d"], rule: "Circle, square, repeat." },
  { seq: ["c", "c", "s", "c", "c"], answer: "s", options: ["s", "c", "d", "t"], rule: "Two circles, then a square, repeat." },
  { seq: ["c", "s", "t", "c", "s"], answer: "t", options: ["d", "c", "s", "t"], rule: "Circle, square, triangle, repeat." },
  { seq: ["t", "d", "d", "t", "d"], answer: "d", options: ["t", "d", "s", "c"], rule: "A triangle, then two diamonds, repeat." },
  { seq: ["c", "s", "t", "t", "c", "s", "t"], answer: "t", options: ["c", "t", "d", "s"], rule: "Circle, square, then two triangles, repeat." },
]

// Words in the gold ribbon
const MARQUEE = ["Play-based learning", "Education research", "Policy", "Primary schools", "Nepal", "Curiosity"]

// Structured data for search engines
const LD = [
  { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Shape Balapan", inLanguage: "en", publisher: { "@id": `${SITE}/#org` } },
]

// Hero doodle placement and motion. Kept in CSS (not inline) so phones can move them out of the way.
const HERO_CSS = `
.hero .sb-wrap{position:relative;z-index:2}
.hero .doodle{pointer-events:none;z-index:0}
.star-a{top:46px;left:46%}
.ring-a{top:30px;right:3%;opacity:.5}
.twinkle{animation:twinkle 3.6s ease-in-out infinite}
@keyframes twinkle{
  0%,100%{transform:scale(1) rotate(0);opacity:.6}
  50%{transform:scale(1.25) rotate(18deg);opacity:1}
}
@media (max-width:700px){
  .star-a{top:16px;left:auto;right:20px;width:22px;height:22px}
  .ring-a{width:64px;height:64px;top:8px;right:-16px;opacity:.35}
}
@media (prefers-reduced-motion:reduce){.twinkle{animation:none}}
`

// Photo gallery with a full-screen viewer
const Moments = () => {
  const [open, setOpen] = useState(null)
  const touchX = useRef(null)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)
  const total = GALLERY.length
  const isOpen = open !== null

  const openAt = (i) => {
    lastFocus.current = document.activeElement
    setOpen(i)
  }
  const closeBox = useCallback(() => {
    setOpen(null)
    if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus()
  }, [])
  const go = useCallback((d) => setOpen((i) => (i === null ? null : (i + d + total) % total)), [total])

  // Keyboard controls and scroll lock while open
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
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
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, closeBox, go])

  // Preload the next and previous photos
  useEffect(() => {
    if (!isOpen) return
    ;[1, -1].forEach((d) => {
      const im = new Image()
      im.src = GALLERY[(open + d + total) % total].src
    })
  }, [open, isOpen, total])

  // Swipe left or right on phones
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }
  const current = isOpen ? GALLERY[open] : null

  return (
    <section className="sb-section tone-paper grain" aria-label="Photo gallery">
      <div className="sb-wrap">
        <SectionHead eyebrow="On the classroom wall" title="Moments" />
        <p className="note">Tap a photo to view it larger.</p>
        <div className="masonry">
          {GALLERY.map((p, i) => (
            <button key={i} type="button" className="masonry-item" onClick={() => openAt(i)} aria-label={`View photo ${i + 1} larger: ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={`Photo ${open + 1} of ${total}`} onClick={closeBox} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={(e) => { e.stopPropagation(); closeBox() }} aria-label="Close photo">
            <X size={18} />
          </button>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous photo">
            <ChevronLeft size={22} />
          </button>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next photo">
            <ChevronRight size={22} />
          </button>
          <figure key={open} onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} />
            <figcaption>{open + 1} / {total}</figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}

// One shape for the pattern game
const Shape = ({ k, size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
    {k === "c" && <circle cx="24" cy="24" r="20" fill={PLAY_COLORS.c} />}
    {k === "s" && <rect x="6" y="6" width="36" height="36" rx="6" fill={PLAY_COLORS.s} />}
    {k === "t" && <path d="M24 5L44 41H4Z" fill={PLAY_COLORS.t} stroke={PLAY_COLORS.t} strokeWidth="3" strokeLinejoin="round" />}
    {k === "d" && <path d="M24 3L45 24 24 45 3 24Z" fill={PLAY_COLORS.d} />}
  </svg>
)

// "Spot the pattern" mini game
const PatternPlay = () => {
  const [lvl, setLvl] = useState(0)
  const [picked, setPicked] = useState(null)
  const [results, setResults] = useState([])

  const done = lvl >= LEVELS.length
  const level = done ? null : LEVELS[lvl]
  const revealed = picked !== null
  const right = revealed && picked === level.answer
  const score = results.filter(Boolean).length

  const pick = (k) => {
    if (revealed) return
    setPicked(k)
    setResults((r) => [...r, k === level.answer])
  }
  const next = () => { setPicked(null); setLvl((n) => n + 1) }
  const again = () => { setLvl(0); setPicked(null); setResults([]) }
  const verdict = score === LEVELS.length ? "Pattern master!" : score >= 3 ? "Sharp eyes!" : "Every plot twist teaches something."

  return (
    <section className="sb-section tone-paper grain" aria-label="Play break: spot the pattern">
      <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
      <div className="sb-wrap grid-2">
        <div>
          <Eyebrow label="Try a play break" />
          <h2 className="h2" style={{ marginBottom: 16 }}>Spot the<br />pattern</h2>
          <p className="body soft maxw">
            Five quick levels, no pressure. A wrong answer is just a plot twist, and the rule is always revealed. This is the kind of play we bring into classrooms.
          </p>
          <div className="pips" role="img" aria-label={`Level ${Math.min(lvl + 1, LEVELS.length)} of ${LEVELS.length}, score ${score}`}>
            {LEVELS.map((_, n) => {
              const r = results[n]
              const has = r !== undefined
              const cls = has ? (r ? "ok" : "no") : n === lvl && !done ? "cur" : ""
              return <span key={n} aria-hidden="true" className={`pip ${cls}`}>{has ? (r ? "✓" : "✗") : ""}</span>
            })}
          </div>
        </div>

        <div className="game" aria-live="polite">
          {!done ? (
            <>
              <p className="game-label">Level {lvl + 1} · What comes next?</p>
              <div className="seq-row" role="img" aria-label={`The pattern so far: ${level.seq.map((k) => PLAY_NAMES[k]).join(", ")}, then a missing shape`}>
                {level.seq.map((k, n) => <Shape key={n} k={k} size={38} />)}
                <div className={`slot${revealed ? " filled" : ""}`}>{revealed ? <Shape k={level.answer} size={38} /> : "?"}</div>
              </div>
              <div className="opts4">
                {level.options.map((k) => {
                  const isRight = k === level.answer
                  const isPicked = k === picked
                  const cls = revealed ? (isRight ? "right" : isPicked ? "wrong" : "dim") : ""
                  return (
                    <button key={k} type="button" className={`opt ${cls}`} onClick={() => pick(k)} disabled={revealed}
                      aria-label={`${PLAY_NAMES[k]}${revealed ? (isRight ? ", correct answer" : isPicked ? ", your choice" : "") : ""}`}>
                      <Shape k={k} size={36} />
                    </button>
                  )
                })}
              </div>
              {revealed && (
                <div className="game-msg">
                  <strong style={{ color: right ? "#DDA853" : "#F5EEDC" }}>{right ? "Nice spotting!" : "A plot twist!"}</strong>
                  <p>{level.rule}</p>
                  <button type="button" className="btn btn-gold" onClick={next} style={{ minHeight: 44, fontSize: 14 }}>
                    {lvl === LEVELS.length - 1 ? "See my score" : "Next level"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="game-end">
              <p className="game-label">You spotted</p>
              <p className="score" style={{ marginBottom: 8 }}>{score} / {LEVELS.length}</p>
              <p style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: "#DDA853" }}>{verdict}</p>
              <div className="btn-row" style={{ justifyContent: "center" }}>
                <button type="button" className="btn btn-outline-light" onClick={again}><RefreshCw size={15} aria-hidden="true" /> Play again</button>
                <TopLink to="/projects" className="btn btn-gold">See our projects <ArrowRight size={14} aria-hidden="true" /></TopLink>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// Roller coaster track and the five stops on it
const TRACK = "M60 280L110 280C200 280 230 90 330 90C430 90 440 250 520 250C600 250 610 170 680 170C750 170 760 250 820 250C880 250 900 130 980 110"
const STOPS = [[110, 280], [330, 90], [520, 250], [680, 170], [938, 132]]

// The cart that rides the track
const Cart = () => (
  <g>
    <rect x="-34" y="-30" width="68" height="24" rx="8" fill="#DDA853" />
    <rect x="-34" y="-30" width="68" height="8" rx="4" fill="#183B4E" />
    <circle cx="-20" cy="-4" r="7" fill="#F5EEDC" stroke="#183B4E" strokeWidth="3" />
    <circle cx="20" cy="-4" r="7" fill="#F5EEDC" stroke="#183B4E" strokeWidth="3" />
  </g>
)

// Animated journey timeline
const Coaster = () => {
  const [ride, setRide] = useState(0)
  const [shown, setShown] = useState(0)
  const [reduce] = useState(() => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const motion = useRef(null)
  const rail = useRef(null)
  const fractions = useRef([])
  const timers = useRef([])

  // Work out where each stop sits along the track
  useEffect(() => {
    const el = rail.current
    if (el && el.getTotalLength) {
      const total = el.getTotalLength()
      fractions.current = STOPS.map(([sx, sy]) => {
        let best = 0, bd = Infinity
        for (let k = 0; k <= 600; k++) {
          const pt = el.getPointAtLength((total * k) / 600)
          const d = (pt.x - sx) ** 2 + (pt.y - sy) ** 2
          if (d < bd) { bd = d; best = k / 600 }
        }
        return best
      })
    }
    return () => timers.current.forEach(clearTimeout)
  }, [])

  // Start the cart animation after each click
  useEffect(() => { if (ride && motion.current && motion.current.beginElement) motion.current.beginElement() }, [ride])

  const start = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    const DUR = 7000
    setShown(0)
    setRide((r) => r + 1)
    STOPS.forEach((_, i) => {
      timers.current.push(setTimeout(() => setShown(i + 1), (fractions.current[i] || (i + 1) / 5) * DUR))
    })
  }

  // Show everything at once if the visitor prefers reduced motion
  const visible = reduce ? STOPS.length : shown
  const pop = reduce ? "none" : "stopPop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)"

  return (
    <div>
      <svg viewBox="0 20 1040 300" role="img" aria-label="A roller-coaster track climbing through five numbered milestones" style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}>
        {STOPS.map(([x, y], i) => i < visible && (
          <line key={`l${i}`} x1={x} y1={y} x2={x} y2={318} stroke="#183B4E" strokeOpacity="0.22" strokeWidth="3" strokeDasharray="4 8" />
        ))}
        <path d={TRACK} stroke="#DDA853" strokeOpacity="0.7" strokeWidth="16" strokeDasharray="3 12" fill="none" />
        <path ref={rail} d={TRACK} stroke="#183B4E" strokeWidth="6" strokeLinecap="round" fill="none" />
        <line x1="980" y1="110" x2="980" y2="44" stroke="#183B4E" strokeWidth="4" strokeLinecap="round" />
        <path d="M980 44L1022 58L980 72z" fill="#DDA853" />
        {STOPS.map(([x, y], i) => i < visible && (
          <g key={`s${i}`} style={{ animation: pop, transformBox: "fill-box", transformOrigin: "center" }}>
            <circle cx={x} cy={y} r="21" fill="#DDA853" stroke="#183B4E" strokeWidth="4" />
            <text x={x} y={y + 8} textAnchor="middle" fontSize="22" fontWeight="900" fill="#183B4E">{i + 1}</text>
          </g>
        ))}
        {ride === 0
          ? <g transform="translate(60 280)"><Cart /></g>
          : <g key={ride}><Cart /><animateMotion ref={motion} dur="7s" begin="indefinite" fill="freeze" rotate="auto" path={TRACK} /></g>}
      </svg>

      {!reduce && (
        <div className="coaster-cta" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, margin: "12px 0 32px" }}>
          <button type="button" className="btn btn-navy" onClick={start} style={{ color: "#DDA853", flexShrink: 0 }}>
            <RefreshCw size={15} aria-hidden="true" /> {ride ? "Ride again" : "Send the cart"}
          </button>
          {ride === 0 && <p className="note">Ride the track to see how we got here.</p>}
        </div>
      )}

      <ol className="coaster-list">
        {TIMELINE.map((m, i) => i < visible && (
          <li key={m.when}>
            <span aria-hidden="true" className="icon-dot">{i + 1}</span>
            <div>
              <p className="coaster-when">{m.when}</p>
              <h3 className="h3" style={{ marginBottom: 6 }}>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

// Home page
const Home = () => (
  <main className="sb">
    <Seo
      title="Shape Balapan | Play-Based Learning & Education Research in Nepal"
      description="Shape Balapan brings play-based, game-led learning into Nepal's primary classrooms and researches how it can shape education policy. An IRD initiative."
      path="/"
      jsonLd={LD}
    />

    {/* Hero */}
    <section className="sb-section hero tone-canvas grain dotgrid">
      <style>{HERO_CSS}</style>

      <svg className="doodle twinkle star-a" aria-hidden="true" width="34" height="34" viewBox="0 0 24 24">
        <path d="M12 1L14.5 9.5 23 12 14.5 14.5 12 23 9.5 14.5 1 12 9.5 9.5Z" fill="none" stroke="#27548A" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <svg className="doodle spin ring-a" aria-hidden="true" width="110" height="110" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill="none" stroke="#DDA853" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      </svg>
      <svg className="doodle bob hide-sm" aria-hidden="true" width="46" height="46" viewBox="0 0 48 48" style={{ top: "62%", left: "3%", opacity: 0.85 }}>
        <circle cx="24" cy="24" r="20" fill="#DDA853" />
      </svg>
      <svg className="doodle bob hide-sm" aria-hidden="true" width="44" height="44" viewBox="0 0 48 48" style={{ bottom: "22%", right: "6%", opacity: 0.8, animationDelay: "1s" }}>
        <path d="M24 5L44 41H4Z" fill="#8DB4E2" stroke="#8DB4E2" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <svg className="doodle spin hide-sm" aria-hidden="true" width="40" height="40" viewBox="0 0 48 48" style={{ top: "40%", left: "48%", opacity: 0.7 }}>
        <path d="M24 3L45 24 24 45 3 24Z" fill="#E8A5A0" />
      </svg>

      <div className="sb-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="up" style={{ animationDelay: ".05s" }}><Eyebrow label="Game-Based Learning · Nepal" /></div>
            <h1 className="display up" style={{ animationDelay: ".15s" }}>
              Learning<br />Through<br /><span className="mark">Play</span>
            </h1>
            <div className="up" style={{ animationDelay: ".25s" }}><Squiggle width={150} /></div>
            <p className="lead up" style={{ animationDelay: ".35s" }}>
              We bring play-based, game-led learning into Nepal's primary classrooms, and research how it can shape policy.
            </p>
            <div className="btn-row up" style={{ animationDelay: ".45s" }}>
              <TopLink to="/projects" className="btn btn-gold">Check out our projects <ArrowRight size={16} aria-hidden="true" /></TopLink>
              <TopLink to="/vision" className="btn btn-outline">Our vision</TopLink>
            </div>
          </div>

          <div className="hero-art up" style={{ animationDelay: ".25s" }}>
            <div className="arch-back" aria-hidden="true" />
            <div className="arch">
              <img src={img} alt="Children learning through play at a Shape Balapan session in Nepal" fetchPriority="high" decoding="async" style={{ objectPosition: HERO_FOCUS }} />
            </div>
            <span className="sticker sticker-a bob" aria-hidden="true"><b>300+</b> students</span>
            <span className="sticker sticker-b bob" aria-hidden="true" style={{ animationDelay: "1.2s" }}><b>8+</b> projects</span>
          </div>
        </div>

        <div className="stat-bar" role="list" aria-label="Shape Balapan at a glance">
          {[
            { num: "300+", label: "Students Reached" },
            { num: "8+", label: "Innovative Projects" },
            { num: "2025", label: "Founded" },
          ].map(({ num, label }) => (
            <div key={label} className="stat" role="listitem">
              <b>{num}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Gold ribbon */}
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((g) => (
          <div className="marquee-group" key={g}>
            {MARQUEE.map((m) => (
              <span key={m} style={{ display: "inline-flex", alignItems: "center", gap: 28 }}>{m}<span>✦</span></span>
            ))}
          </div>
        ))}
      </div>
    </div>

    {/* What we do */}
    <section className="sb-section tone-navy grain dotgrid has-wave">
      <div className="tex" style={{ backgroundImage: `url(${Shapes})` }} aria-hidden="true" />
      <div className="glow" style={{ top: -80, left: -80, width: 300, height: 300, background: "#DDA853", opacity: 0.14 }} aria-hidden="true" />
      <div className="sb-wrap">
        <SectionHead dark eyebrow="Our Mission" title={<>What<br />We Do</>} />
        <div className="bento">
          <div className="bento-main">
            <p className="body" style={{ marginBottom: 8, opacity: 0.9 }}>
              We bridge the gap between policymakers and educators, working toward the integration of play-based pedagogy into Nepal's elementary schools through primary and secondary research, and direct work with children.
            </p>
            <p className="mini">Research scope</p>
            <div className="chips" style={{ marginBottom: 28 }}>
              {["Pedagogy", "Policy"].map((t) => <span key={t} className="chip chip-dark">{t}</span>)}
            </div>
            <div>
              <TopLink to="/vision" className="btn btn-gold">Read our full vision <ArrowRight size={16} aria-hidden="true" /></TopLink>
            </div>
          </div>
          <article className="card card-glass reveal">
            <span className="icon-dot"><BookOpen size={20} aria-hidden="true" /></span>
            <h3 className="h3" style={{ color: "#DDA853" }}>Pedagogy</h3>
            <p className="body soft" style={{ fontSize: 15 }}>Evaluating the cognitive impact of play-based learning at primary schools in Nepal and the assessment methods used by teachers across the world.</p>
          </article>
          <article className="card card-glass reveal">
            <span className="icon-dot"><Landmark size={20} aria-hidden="true" /></span>
            <h3 className="h3" style={{ color: "#DDA853" }}>Policy</h3>
            <p className="body soft" style={{ fontSize: 15 }}>Examining the alignment between national education directives and street-level practice, through policy transmission and the lived realities of educators and students.</p>
          </article>
        </div>
      </div>
      <svg className="wave-bottom" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C180 80 360 0 540 30C720 60 900 80 1080 40C1200 15 1320 20 1440 40V80H0Z" />
      </svg>
    </section>

    <Moments />

    {/* Journey */}
    <section className="sb-section tone-canvas grain dotgrid" aria-label="Our journey">
      <div className="sb-wrap">
        <SectionHead eyebrow="How we got here" title="Our Journey" />
        <Coaster />
      </div>
    </section>

    <PatternPlay />

    {/* Parent organisation */}
    <section className="sb-section tone-canvas grain">
      <div className="sb-wrap grid-2">
        <div>
          <Eyebrow label="Our Parent Organisation" />
          <h2 className="h2" style={{ marginBottom: 16, fontSize: "clamp(28px, 4vw, 46px)" }}>Institute for<br />Rural Development</h2>
          <div style={{ marginBottom: 20 }}><Squiggle width={100} /></div>
          <p className="body" style={{ marginBottom: 14, opacity: 0.9 }}>
            IRD is empowering and guiding local leadership and communities to build the foundation for sustainable rural development, rooted in Nepal's ethos.
          </p>
          <p className="body soft" style={{ marginBottom: 28 }}>
            Shape Balapan is an IRD initiative, bringing that same commitment to grassroots change into Nepal's primary classrooms, one curious child at a time.
          </p>
          <a href="https://ird.com.np/" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Visit IRD <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="card-stack">
          {[
            { title: "Sustainable Development", body: "Building systems and capacities that communities can own and grow long after any programme ends." },
            { title: "Local Leadership", body: "Rooting every initiative in the knowledge, agency, and lived experience of Nepal's local communities." },
            { title: "Nepal's Ethos", body: "Drawing on cultural values and contextual wisdom as the bedrock, not the backdrop, of development work." },
          ].map(({ title, body }) => (
            <article key={title} className="card card-cream card-row reveal" style={{ padding: 20 }}>
              <span className="icon-dot" style={{ width: 40, height: 40 }}><Leaf size={16} aria-hidden="true" /></span>
              <div>
                <h3 className="h3" style={{ color: "#27548A", fontSize: 16 }}>{title}</h3>
                <p className="body soft" style={{ fontSize: 14 }}>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="sb-section tone-navy grain dotgrid">
      <div className="tex" style={{ backgroundImage: `url(${Shapes})` }} aria-hidden="true" />
      <div className="glow" style={{ bottom: -80, left: -80, width: 300, height: 300, background: "#27548A", opacity: 0.5 }} aria-hidden="true" />
      <div className="sb-wrap">
        <Eyebrow label="What We Stand For" dark />
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 14, marginBottom: "clamp(22px, 5vw, 44px)" }}>
          <h2 className="h2">Our<br />Values</h2>
          <TopLink to="/vision" className="link-arrow">See all five values <ArrowRight size={14} aria-hidden="true" /></TopLink>
        </div>
        <div className="grid-cards">
          {[
            { Icon: Shield, title: "Emotional Safety", blurb: "Children learn best in classrooms where they feel emotionally safe." },
            { Icon: Users, title: "Collaborative Inquiry", blurb: "We enter schools as learners first, honoring educators' lived experience." },
            { Icon: Search, title: "Curiosity over Criticism", blurb: "Inquiry, not judgment, guides how we approach policy and practice." },
          ].map(({ Icon, title, blurb }) => (
            <article key={title} className="card card-glass reveal">
              <span className="icon-dot"><Icon size={18} strokeWidth={2.2} aria-hidden="true" /></span>
              <h3 className="h3" style={{ color: "#DDA853" }}>{title}</h3>
              <p className="body soft" style={{ fontSize: 14 }}>{blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <CtaBand title="Meet the innovative minds!" to="/team" label="Check out the Team" />
  </main>
)

export default Home