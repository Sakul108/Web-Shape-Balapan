import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Link2, Check } from "lucide-react"

const SITE_URL = "https://shape-balapan.ird.com.np"

const PATH = "/projects/final-ten-minutes-case-study"

const REFERENCES = [
  { text: "Barton, C. (2018). On formative assessment in math: How diagnostic questions can help. American Educator, Summer 2018, 33–35.",
    url: "https://www.aft.org/sites/default/files/ae_summer2018_barton.pdf" },
  { text: "Bennett, R. E. (2011). Formative assessment: A critical review. Assessment in Education: Principles, Policy & Practice, 18(1), 5–25.",
    url: "https://doi.org/10.1080/0969594X.2010.513678" },
  { text: "Black, P., & Wiliam, D. (1998). Assessment and classroom learning. Assessment in Education: Principles, Policy & Practice, 5(1), 7–74.",
    url: "https://doi.org/10.1080/0969595980050102" },
  { text: "Black, P., & Wiliam, D. (2009). Developing the theory of formative assessment. Educational Assessment, Evaluation and Accountability, 21(1), 5–31.",
    url: "https://doi.org/10.1007/s11092-008-9068-5" },
  { text: "Franke, M. L., Webb, N. M., Chan, A. G., Ing, M., Freund, D., & Battey, D. (2009). Teacher questioning to elicit students’ mathematical thinking in elementary school classrooms. Journal of Teacher Education, 60(4), 380–392.",
    url: "https://doi.org/10.1177/0022487109339906" },
  { text: "Hattie, J., & Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112.",
    url: "https://doi.org/10.3102/003465430298487" },
  { text: "Heritage, M., & Heritage, J. (2013). Teacher questioning: The epicenter of instruction and assessment. Applied Measurement in Education, 26(3), 176–190.",
    url: "https://doi.org/10.1080/08957347.2013.793190" },
  { text: "Kingston, N., & Nash, B. (2011). Formative assessment: A meta-analysis and a call for research. Educational Measurement: Issues and Practice, 30(4), 28–37.",
    url: "https://doi.org/10.1111/j.1745-3992.2011.00220.x" },
  { text: "Wiliam, D., & Thompson, M. (2008). Integrating assessment with learning: What will it take to make it work? In C. A. Dwyer (Ed.), The future of assessment: Shaping teaching and learning (pp. 53–82). Lawrence Erlbaum Associates.",
    url: "https://doi.org/10.4324/9781315086545-3" },
  { text: "Yao, Y., et al. (2024). The impact of formative assessment on K-12 learning: A meta-analysis. Educational Research and Evaluation, 29(7–8), 452–475.",
    url: "https://doi.org/10.1080/13803611.2024.2363831" },
]

// Within-pair differences (Group A minus Group B), sorted. From the paper's Figure 2 and appendix.
const PAIR_DIFFS = [
  { id: "P12", d: -9 }, { id: "P14", d: -7 }, { id: "P15", d: -7 }, { id: "P03", d: -5 },
  { id: "P04", d: -2 }, { id: "P08", d: 0 }, { id: "P06", d: 1 }, { id: "P13", d: 3 },
  { id: "P02", d: 3.5 }, { id: "P07", d: 4 }, { id: "P05", d: 5 }, { id: "P01", d: 5 },
  { id: "P16", d: 6 }, { id: "P09", d: 8 }, { id: "P17", d: 8 }, { id: "P10", d: 9.5 },
]
const MEAN_DIFF = 1.44

const NAVY = "#183B4E"
const GOLD = "#DDA853"
const CREAM = "#F5EEDC"

/* ---------- Building blocks (same look as the Kaski case study) ---------- */

const P = ({ children }) => (
  <p className="text-[16px] sm:text-[17px] text-justify mb-6" style={{ color: NAVY, lineHeight: 1.9 }}>
    {children}
  </p>
)

const H = ({ children }) => (
  <h2 className="font-black mt-12 mb-5 leading-snug"
    style={{ color: NAVY, fontSize: "clamp(20px, 2.6vw, 26px)" }}>
    {children}
  </h2>
)

const Caption = ({ children, className = "" }) => (
  <p className={`text-[13px] sm:text-sm ${className}`} style={{ color: "rgba(24,59,78,0.75)", lineHeight: 1.6 }}>
    {children}
  </p>
)

const Quote = ({ children }) => (
  <blockquote className="my-8 pl-5" style={{ borderLeft: `4px solid ${GOLD}` }}>
    {children}
  </blockquote>
)

const QuoteLine = ({ children }) => (
  <p className="text-[16px] sm:text-[17px] mb-2" style={{ color: NAVY, lineHeight: 1.9 }}>{children}</p>
)

const Table = ({ head, rows, caption }) => (
  <figure className="my-8">
    <div className="overflow-x-auto rounded-lg" style={{ border: `1.5px solid ${NAVY}` }}>
      <table className="w-full text-left" style={{ color: NAVY, fontSize: 15, lineHeight: 1.55, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-bold align-top" style={{ background: NAVY, color: CREAM }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ background: i % 2 ? "rgba(24,59,78,0.06)" : "transparent", borderTop: "1px solid rgba(24,59,78,0.15)" }}>
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3 align-top" style={j === 0 ? { fontWeight: 700 } : undefined}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Caption className="mt-3">{caption}</Caption>
  </figure>
)

/* Bar chart of the 16 within-pair differences, drawn in SVG so no image file is needed */
const PairChart = () => {
  const W = 640, zeroY = 130, unit = 11, left = 44, step = 36, barW = 26
  const y = (v) => zeroY - v * unit
  return (
    <figure className="my-8">
      <svg viewBox="0 0 640 290" className="w-full h-auto block" role="img"
        aria-label="Bar chart of the difference in final score between Group A and Group B for each of the 16 matched pairs, sorted from most negative to most positive. The mean difference is +1.44 marks.">
        {[-10, -5, 0, 5, 10].map((t) => (
          <g key={t}>
            <line x1={left - 6} x2={W - 8} y1={y(t)} y2={y(t)}
              stroke={t === 0 ? NAVY : "rgba(24,59,78,0.15)"} strokeWidth={t === 0 ? 1.5 : 1} />
            <text x={left - 12} y={y(t) + 4} textAnchor="end" fontSize="11" fill={NAVY}>{t > 0 ? `+${t}` : t}</text>
          </g>
        ))}
        {PAIR_DIFFS.map((p, i) => {
          const x = left + 8 + i * step
          const top = p.d >= 0 ? y(p.d) : zeroY
          const h = Math.abs(p.d) * unit
          return (
            <g key={p.id}>
              {h > 0 && <rect x={x} y={top} width={barW} height={h} rx="2" fill={p.d >= 0 ? NAVY : GOLD} />}
              <text x={x + barW / 2} y={252} textAnchor="middle" fontSize="10" fill={NAVY}>{p.id}</text>
            </g>
          )
        })}
        <line x1={left - 6} x2={W - 8} y1={y(MEAN_DIFF)} y2={y(MEAN_DIFF)} stroke={NAVY} strokeWidth="1.5" strokeDasharray="5 4" />
        <text x={W - 8} y={y(MEAN_DIFF) - 6} textAnchor="end" fontSize="11" fontWeight="700" fill={NAVY}>Mean +1.44</text>
        <text x={left - 34} y={22} fontSize="11" fill={NAVY}>Marks (A − B)</text>
        <text x={W / 2} y={282} textAnchor="middle" fontSize="11" fill={NAVY}>Matched pair</text>
      </svg>
      <Caption className="mt-3">
        Figure 1: Difference in final score within each matched pair (Group A minus Group B), sorted. Navy bars
        mean the written-worksheet student scored higher; gold bars mean the questioning student did. The
        95% confidence interval for the mean runs from −1.69 to +4.57, so it includes zero.
      </Caption>
    </figure>
  )
}

/* ---------- Page ---------- */

const MathsCaseStudy = () => {
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const goBack = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: "instant" })
    navigate("/projects?section=case-study")
  }

  const copyLink = async () => {
    const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    const origin = isLocal ? SITE_URL : window.location.origin
    const url = `${origin}${PATH}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt("Copy this link:", url)
    }
  }

  return (
    <main className="w-full" style={{ background: CREAM }}>

      {/* HEADER */}
      <section className="px-6 sm:px-10"
        style={{
          background: NAVY, borderBottom: `4px solid ${GOLD}`,
          paddingTop: "clamp(40px, 8vw, 72px)", paddingBottom: "clamp(40px, 8vw, 72px)",
        }}>
        <div className="max-w-3xl mx-auto">
          <a href="/projects?section=case-study" onClick={goBack}
            className="inline-flex items-center gap-2 mb-8 text-[13px] font-bold uppercase tracking-widest"
            style={{ color: GOLD, textDecoration: "none" }}>
            <ArrowLeft size={14} /> Back to Projects
          </a>

          <div className="flex items-center gap-2 sm:gap-3 mb-4">
            <div className="w-6 sm:w-8 h-0.75 rounded-full shrink-0" style={{ background: GOLD }} />
            <span className="text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.18em]" style={{ color: GOLD }}>
              Team 2 · Rethinking Assessment
            </span>
          </div>

          <h1 className="font-black mb-7"
            style={{ color: CREAM, fontSize: "clamp(22px, 5vw, 46px)", lineHeight: 1.25, textWrap: "balance" }}>
            Written worksheets or targeted questioning?
            <span className="block mt-4 sm:mt-0 text-[0.7em] sm:text-[1em] leading-snug sm:leading-tight"
              style={{ color: GOLD, textWrap: "balance" }}>
              Two uses of the final ten minutes in a Grade 5 mathematics classroom in Nepal
            </span>
          </h1>

          <p className="text-[15px] sm:text-base mb-6" style={{ color: "rgba(245,238,220,0.8)", lineHeight: 1.7 }}>
            <span className="font-bold" style={{ color: GOLD }}>Contributors: </span>
            Tol Prasad Kafle, Mhigshang Yolmo Lo, Dibyansh Shah
          </p>

          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-[14px]"
            style={{ background: "transparent", color: CREAM, border: "1.5px solid rgba(245,238,220,0.35)", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(245,238,220,0.10)" }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent" }}
          >
            {copied ? <Check size={14} /> : <Link2 size={14} />}
            {copied ? "Link copied" : "Copy share link"}
          </button>
        </div>
      </section>

      {/* ARTICLE */}
      <article className="max-w-3xl mx-auto px-6 sm:px-10 py-12 sm:py-16">

        <P>
          Picture the last ten minutes of a mathematics lesson. The bell is close, the board is full,
          and a teacher with 34 students has to decide how to find out who actually understood the
          lesson. One option is a short worksheet for everyone. Another is to ask a handful of
          students how they got their answers. Which one tells the teacher more, and which one can
          she keep up for a whole term?
        </P>

        <P>
          This case study reports a small attempt to answer that question. Over a six-day unit on
          decimals, we compared the two options in one Grade 5 classroom. We are presenting it as a pilot
          study: what we did, what the numbers show, and, just as importantly, what they cannot show.
        </P>

        <H>The question and the classroom</H>

        <P>
          Formative assessment is usually described as a cycle: gather evidence about what students
          understand, then use it to adjust teaching (Black &amp; Wiliam, 2009). The cycle only works if
          the evidence is used. Most research asks whether formative assessment works at all. Our
          question was narrower and more practical: when only about ten minutes remain at the end of a
          lesson, how does a whole-class written worksheet compare with structured revision and
          targeted verbal questioning?
        </P>

        <P>
          Our researchers’ own experience is that Nepali classrooms often have 30 to 50 students and
          no assistant teacher, and that a teacher may teach around six periods a day. This is not
          based on a formal survey. Under those conditions, a routine that is educationally attractive
          but slow for the teacher may be hard to sustain, so we treated teacher workload as part of
          the question alongside student performance.
        </P>

        <H>How the study was set up</H>

        <P>
          The study took place in one Grade 5 classroom (the school is anonymised) during a six-day
          decimals unit. Each 45-minute lesson had about 30 minutes of shared teaching, about 5 minutes
          of transitions, and about 10 minutes for the group-specific activity. Before teaching began,
          all 34 students sat a 16-mark pre-test on the prior knowledge the unit needed, mainly
          fractions. We then formed 17 pairs of students with the same or very close pre-test scores
          and placed one student from each pair in each group.
        </P>

        <Table
          head={["", "Group A: written worksheet", "Group B: revision and questioning"]}
          rows={[
            ["Same for both", "Teacher, lesson content, 30 minutes of core teaching, in-lesson questioning, no homework, common next-day remediation, same final test", "Teacher, lesson content, 30 minutes of core teaching, in-lesson questioning, no homework, common next-day remediation, same final test"],
            ["Final 10 minutes", "A whole-class written worksheet on the day’s concepts, in three parallel versions to deter copying", "Structured revision while a researcher questioned four to five sampled students and gave immediate feedback. Any student could ask questions"],
            ["Evidence produced", "Written answers from every present student", "Detailed spoken reasoning from a daily sample of four to five students"],
          ]}
          caption="Table 1: What was the same for both groups and what differed."
        />

        <P>
          In Group B, students were sorted into four levels using their pre-test results: not
          struggling, slightly confused, considerably confused, and not yet grasping the idea. Each day,
          at least one student from every level was questioned. Because a student could be asked on
          more than one day, nobody could be sure of not being asked again. Probing questions such as
          “How did you get your answer?” were used to separate conceptual, procedural and
          calculation difficulties.
        </P>

        <P>
          After each lesson, the two researchers compared what each approach had revealed. The main
          learning gaps from either group were then addressed in a common remediation segment at the
          start of the next lesson. After the six days and a three-day break with no homework, all
          students had a common revision session and then took an unannounced 35-mark final test.
          Students were identified by roll number, and the person scoring the test did not know which
          group they belonged to.
        </P>

        <H>What the final test showed</H>

        <P>
          One Group A student was absent for almost the whole unit, so he and his partner were
          excluded. That left 16 pairs (32 students). The two groups started very close together on
          the pre-test: Group A averaged 12.25 out of 16 and Group B averaged 12.00.
        </P>

        <Table
          head={["Measure", "Group A (written)", "Group B (revision + verbal)"]}
          rows={[
            ["Pre-test /16, mean (SD)", "12.25 (3.34)", "12.00 (3.52)"],
            ["Final /35, mean (SD)", "19.69 (5.28)", "18.25 (8.10)"],
            ["Final /35, median (range)", "19.25 (10.0 to 30.0)", "17.00 (8.0 to 32.0)"],
            ["Pairs where this group scored higher", "10", "5 (1 pair tied)"],
            ["Final score as % of 35", "56.3%", "52.1%"],
          ]}
          caption="Table 2: Pre-test and final assessment results for the 16 matched pairs."
        />

        <P>
          The average difference was +1.44 marks in favour of Group A, with a 95% confidence interval
          from −1.69 to +4.57 (paired t-test p = 0.343; Wilcoxon signed-rank p = 0.363). The interval
          includes zero, so we cannot say the groups differed. Group A scored higher in ten pairs and
          Group B in five. Group B’s scores were more spread out, and that group contains both the
          highest score (32) and several of the lowest (down to 8).
        </P>

        <PairChart />

        <P>
          We ran several checks to see whether any single pair or choice of method was driving the
          result: using only the pairs with identical pre-test scores, removing the two largest
          differences, adjusting for pre-test differences, and leaving out one pair at a time. None
          came close to conventional significance and the direction never reversed.
        </P>

        <H>This result is inconclusive, not “no difference”</H>

        <P>
          It is easy to read a non-significant result as proof that two approaches are the same. With
          16 pairs, it is not. A study this size has 80% power only for fairly large differences (about
          4.4 marks), and its power to detect a difference as large as the one we observed was around
          15%. The honest reading is that this study can neither show a difference nor show equivalence.
        </P>

        <P>
          One exploratory pattern is worth noting but not trusting. When pairs were split by pre-test
          score, the largest gap in favour of Group A appeared among the three lowest-scoring pairs
          (+5.83 marks). We chose these cut-offs after seeing the data and the groups are tiny, so we
          treat it as an idea for a larger study and not as a finding.
        </P>

        <H>What each approach revealed in the classroom</H>

        <P>
          The scores were close. The classroom experience of the two routines was not. The
          observations below are the researchers’ own impressions and were not formally measured.
        </P>

        <P>
          <strong>Worksheets.</strong> Every present student in Group A produced a written record each
          day, which helped identify recurring errors. The cost was considerable: three equivalent
          versions had to be prepared each day, scripts had to be collected, and checking the 16
          analysed students’ scripts took about 20 to 30 minutes daily. Short items with little space
          for rough work did not always show how a student reasoned when the answer was right.
        </P>

        <P>
          <strong>Questioning.</strong> Asking four to five students a day allowed immediate feedback
          and follow-up probes. Students sitting nearby could overhear the feedback, and some Group B
          students came forward with their own questions. The limit is coverage: only a sample of
          students is reached each day, and the quality of the evidence depends on the questioner’s skill.
        </P>

        <H>When a correct answer hides a learning gap</H>

        <P>
          The clearest example came from Group B. One student gave correct answers to
          fraction-to-decimal conversion problems. When the researcher asked how he reached an answer,
          he explained that he was using long division, not the method taught in class.
        </P>

        <Quote>
          <QuoteLine>Taught method for 5/2: multiply the top and bottom by 5 to get 25/10, then shift the decimal point one place to get 2.5.</QuoteLine>
          <QuoteLine>Student’s method for 5/2: divide 5 by 2 with long division, add a decimal point and a zero, and get 2.5.</QuoteLine>
        </Quote>

        <P>
          Both methods are valid and both give 2.5, so a written answer alone would have looked fully
          correct. We still treat it as a learning gap, because the unit was designed to build
          equivalent-fraction and place-value reasoning, and a student who relies only on division may
          struggle with questions that need those ideas. This is a single observation. It shows what
          questioning can uncover, not that questioning is better than written work.
        </P>

        <Table
          head={["Feature", "Group A: written worksheet", "Group B: revision + questioning"]}
          rows={[
            ["Students assessed per day", "All present students", "About 4 to 5 sampled students"],
            ["Type of evidence", "Written answers, permanent record", "Spoken reasoning, immediate follow-up and feedback"],
            ["Teacher effort after class", "Three versions to prepare; 20 to 30 minutes a day to check 16 scripts", "Short notebook record of gaps; no daily marking"],
            ["Main strength", "Broad coverage and a record that can be seen later", "Depth of insight and live feedback; revealed a gap hidden by a correct answer"],
            ["Main limitation", "Little rough-work space; right answers did not show reasoning", "Only a sample of students each day; depends on the questioner’s skill"],
          ]}
          caption="Table 3: The practical contrast between the two approaches in this classroom."
        />

        <H>Why the scores may have been so close</H>

        <P>
          We cannot test the following explanations with our data, so we offer them as hypotheses.
          First, learning gaps from both groups fed into the same next-day remediation, which may have
          evened out the support students received and made the final ten minutes matter less. Second,
          Group B combined revision with questioning, so the contribution of each cannot be separated.
          Third, running both conditions in one room may have let students notice what the other group
          was doing. Fourth, study outside school was not controlled. Fifth, the study had low power.
        </P>

        <P>
          The first explanation fits a point from the wider literature: formative assessment depends
          on how the evidence is used (Black &amp; Wiliam, 2009; Wiliam &amp; Thompson, 2008). In our
          classroom, evidence from both routines was used in the same way. The format of the last ten
          minutes may matter less than what the teacher does with what she learns.
        </P>

        <H>Limitations</H>

        <P>
          This is a small, non-randomised study in a single classroom on a single six-day topic.
          Students were matched on one pre-test, which reduces measured differences but does not remove
          unmeasured ones. One researcher had taught some of the students in earlier grades, which may
          have shaped their comfort and responses. The teachers and researchers who ran the lessons
          were not blind to group, although the scorer was. Observations about calmness, confidence and
          comfort are impressions, and the secondary analyses were not adjusted for multiple
          comparisons. The study cannot establish that either approach is better, and it should not be
          generalised across schools or topics.
        </P>

        <H>Practical suggestions for teachers</H>

        <P>
          These suggestions come from classroom experience and observed time demands, not from proven
          causal findings.
        </P>

        <ol className="mb-6 space-y-4 list-decimal pl-6" style={{ color: NAVY, lineHeight: 1.9 }}>
          <li className="text-[16px] sm:text-[17px]">
            <strong>Use structured revision with targeted questioning for the daily final minutes.</strong>{" "}
            A teacher can sort the class into ability groups, ask one student from each group whenever a
            key concept is taught, and avoid signalling who will be asked next.
          </li>
          <li className="text-[16px] sm:text-[17px]">
            <strong>Use written worksheets periodically,</strong> for example weekly, fortnightly or at
            the end of a chapter in a separate period. Daily marking would be hard to sustain with 30 to
            60 students and around six periods a day.
          </li>
          <li className="text-[16px] sm:text-[17px]">
            <strong>Probe reasoning and keep brief daily gap records.</strong> Ask how a student reached
            an answer even when it is correct, and use the next lesson’s opening minutes to address
            what you find.
          </li>
          <li className="text-[16px] sm:text-[17px]">
            <strong>Combine the two where possible.</strong> Our results give no reason to treat them
            as competitors, and they offer complementary breadth and depth.
          </li>
        </ol>

        <H>What a follow-up study would need</H>

        <P>
          For an effect the size we observed (dz ≈ 0.24), a follow-up would need roughly 130 to 140
          matched pairs to reach 80% power. A larger, multi-classroom study with stronger group
          assignment, standardised learning-gap coding, and a measure of teacher time would be the
          natural next step. The value of this pilot is in documenting the comparison honestly and
          pointing to that step.
        </P>

        <H>Ethics and consent</H>

        <P>
          The participants were minors, so their privacy, dignity and well-being were placed above the
          research aims. The principal gave permission, and a written consent form went home for every
          student’s parent or guardian; every parent or guardian consented and no one withdrew. Both
          groups received the same teacher, core teaching and remediation, so no student was deprived of
          instruction. The school is anonymised, students appear in the records only as roll-number
          codes, and findings are reported at group level. The study was funded by the Institute for
          Rural Development Nepal and was not reviewed by a formal institutional ethics committee, as
          none was available to the researchers.
        </P>

        <H>Acknowledgements</H>

        <P>
          We thank the school principal, the Grade 5 students, and their parents and guardians. We are
          grateful to the Institute for Rural Development Nepal for funding this study, and to Mr.
          Lakshman Bista, Advisor to Shape Balapan, and Astha Ghimire, Founder of Shape Balapan, for
          their support throughout.
        </P>

        <H>References</H>

        <ul className="mb-6 space-y-3" style={{ color: NAVY, lineHeight: 1.7 }}>
          {REFERENCES.map((r) => (
            <li key={r.url} className="text-[15px] sm:text-[16px]">
              <a href={r.url} target="_blank" rel="noopener noreferrer"
                className="underline underline-offset-4 break-words"
                style={{ color: "#27548A", textDecorationColor: GOLD, textDecorationThickness: "2px" }}>
                {r.text}
              </a>
            </li>
          ))}
        </ul>

      </article>

      {/* FOOTER */}
      <section className="py-12 px-6 text-center" style={{ background: NAVY, borderTop: `4px solid ${GOLD}` }}>
        <a href="/projects?section=case-study" onClick={goBack}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base"
          style={{ background: GOLD, color: NAVY, textDecoration: "none", boxShadow: "0 4px 20px rgba(221,168,83,0.30)", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#e8c070"; e.currentTarget.style.transform = "translateY(-2px)" }}
          onMouseLeave={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "" }}>
          <ArrowLeft size={16} /> Back to Team 2 Projects
        </a>
      </section>

    </main>
  )
}

export default MathsCaseStudy