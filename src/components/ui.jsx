import { useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"

// Link that scrolls to top on navigation
export const TopLink = ({ to, children, className = "", ...rest }) => {
  const navigate = useNavigate()
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: "instant" })
    navigate(to)
  }
  return (
    <a href={to} onClick={onClick} className={className} {...rest}>
      {children}
    </a>
  )
}

// Small label with a gold bar
export const Eyebrow = ({ label, dark = false }) => (
  <p className={`eyebrow${dark ? " on-dark" : ""}`}>
    <i aria-hidden="true" />
    {label}
  </p>
)

// Gold wavy line
export const Squiggle = ({ width = 120 }) => (
  <svg width={width} height={Math.round(width * 0.092)} viewBox="0 0 120 11" fill="none" aria-hidden="true" focusable="false" style={{ display: "block" }}>
    <path d="M2 8 Q15 3 30 8 Q45 13 60 8 Q75 3 90 8 Q105 13 118 8" stroke="#DDA853" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
)

// Wave divider at the bottom of a hero
export const Wave = ({ color = "#F5EEDC" }) => (
  <svg className="wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 40 Q 90 8 180 40 T 360 40 T 540 40 T 720 40 T 900 40 T 1080 40 T 1260 40 T 1440 40 V70 H0 Z" fill={color} />
  </svg>
)

// Small pill label
export const Tag = ({ children, tone }) => (
  <span className={`chip${tone === "dark" ? " chip-dark" : tone === "gold" ? " chip-gold" : ""}`}>{children}</span>
)

// Section heading with eyebrow
export const SectionHead = ({ eyebrow, title, dark = false, as: H = "h2" }) => (
  <div className="sec-head">
    <Eyebrow label={eyebrow} dark={dark} />
    <H className="h2">{title}</H>
  </div>
)

// Call-to-action band at the bottom of pages
export const CtaBand = ({ title, sub, to, label }) => (
  <section className="sb-section tone-paper grain cta">
    <div className="sb-wrap cta-inner">
      <Squiggle />
      <h2 className="h2">{title}</h2>
      {sub ? <p className="body soft">{sub}</p> : null}
      <TopLink to={to} className="btn btn-gold">
        {label} <ArrowRight size={16} aria-hidden="true" />
      </TopLink>
    </div>
  </section>
)