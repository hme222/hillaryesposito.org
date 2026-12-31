import React, { useRef } from "react";
import RisoDefs from "../components/riso/RisoDefs";
import CartoField from "../components/riso/CartoField";
import MSKJourney from "../components/MSKJourney";
import MSKMechanism from "../components/MSKMechanism";
import LogisticsMoveMap from "../components/LogisticsMoveMap";
import WorkIndex, { WorkIndexItem } from "../components/WorkIndex";
import useFlagshipReveal from "../hooks/useFlagshipReveal";
import usePageTitle from "../hooks/usePageTitle";
import "../styles/riso-page.css";
import "../styles/flagship-case-study.css";

// The page behind hillaryesposito.com/r/msk, for MSK job 104936 (AI and digital
// literacy). Training leads here; the public home page is unchanged. English only,
// and kept out of search (usePageTitle). Facts: design-docs/case-study-stories/msk.md.
// Epic: always "before the 2025 launch", and never tied to the ~2,000 estimate.

const TRAINING = [
  {
    n: "03",
    title: "Training new office staff",
    finding: "Every new hire got the same course, no matter how much they already knew.",
    change: "I adjusted the one-to-three-week program for each group. Evaluation scores rose overall.",
    illustration: "Illustration, not the real course.",
  },
  {
    n: "02",
    title: "CPR certification",
    finding: "In my earlier office role, I saw a course written in technical, legal language. Clinicians weren’t finishing it.",
    change: "I rewrote it in plain language with physicians and legal. The whole department certified a month before the original deadline.",
    illustration: "Illustration, not the real text.",
  },
];

const TRACKS = ["Clinical", "Operational", "Technical"];
const SKILLS = [
  { skill: "Approved tools", cells: ["Know which tools are cleared for patient care", "Know which tools fit office work", "Know what may connect to MSK data"] },
  { skill: "Clear requests", cells: ["Ask for a plainer version of approved patient education", "Ask for a summary of a long policy", "Ask for a draft query on made-up data"] },
  { skill: "Checking for made-up answers", cells: ["Compare both versions for changes and missing warnings", "Check names, dates and next steps", "Test against a known answer"] },
  { skill: "Privacy", cells: ["Use patient details only in a tool approved for that use, and only what the task needs", "Treat staff and payroll details the same way", "Use approved systems, and only the data the task needs"] },
  { skill: "Bias", cells: ["Ask whether it works less well for some patients", "Ask who the wording could shut out", "Test accuracy for different groups"] },
  { skill: "Patient safety", cells: ["The clinician decides, and patient materials go back through review", "Stop if the task could affect care", "A named, qualified reviewer signs off before anyone relies on it"] },
];

const DECISIONS = [
  { answer: "Yes", when: "Many people do the task, a mistake is easy to catch, and an approved tool exists.", example: "Drafting a meeting agenda." },
  { answer: "Not yet", when: "The need is real, but the tool, the policy or the basic skills aren’t ready.", example: "Advanced prompt courses, until people can check an answer." },
  { answer: "No", when: "Few people need it, training won’t fix the problem, or the risk is higher than the benefit.", example: "A course for a confusing form. Fix the form." },
];

const ROADMAP = [
  { when: "First 3 months", what: "Measure what people can do now. Get one lesson approved and pilot it with one small group.", who: "Clinical, technology and compliance leaders" },
  { when: "Months 4 to 6", what: "Teach digital and AI basics to a few teams. Leaders take the course too.", who: "Managers who can agree on staff time" },
  { when: "Months 7 to 12", what: "Prepare trainers to one standard and sit in on classes. Expand where the scorecard shows it works.", who: "Training teams and instructional designers" },
  { when: "Year 2", what: "Add data skills. Retire lessons people don’t use.", who: "The same leaders, with a year of results" },
];

const SCORECARD = [
  { measure: "Time to proficiency", check: "Days until someone finishes a real task without help", act: "Shorten or split the lessons where people get stuck" },
  { measure: "Errors and rework", check: "Mistakes found in a sample of real work, before and after", act: "Teach the most common mistake first" },
  { measure: "Use on the job", check: "Who used the skill at 30 and 90 days, and what stopped the rest", act: "Fix the barrier with the team that owns it" },
  { measure: "Leader feedback", check: "A short monthly talk with managers about what changed", act: "Agree what to add, change or stop" },
  { measure: "Course changes", check: "What we changed after each group, and whether it helped", act: "Keep what worked and drop what didn’t" },
];

const WORK: WorkIndexItem[] = [
  {
    n: "msk", to: "/case-study/msk", title: "Workflow redesign across four departments", sub: "Memorial Sloan Kettering · Clinical, IT, records and operations",
    desc: "Staff printed patient messages, then scanned them back into the chart. I mapped it across four departments and kept raising it after IT set it aside. IT later built a version. Printing and scanning costs fell about 20% in 2018–2019, a drop that covered more than this workflow.",
    visual: <div className="rp-index__shot rp-index__shot--msk"><MSKJourney decorative lang="en" /></div>,
  },
  {
    n: "army", to: "/case-study/logistics", title: "Cross-regional digital rollout", sub: "U.S. Army · Seven aid stations in three countries",
    desc: "I built shared order tracking from scratch and trained each site to use it. Spending fell 60%. I also made the case to senior leaders to move the warehouse, which cut resupply from 1–2 months to 1–2 weeks.",
    visual: <div className="rp-index__shot rp-index__shot--msk rp-index__shot--logistics"><LogisticsMoveMap decorative /></div>,
  },
  {
    n: "ai", to: "https://labelverification.vercel.app", external: true, title: "AI guardrails: when the tool should ask a person", sub: "AI label checker · Job application take-home project",
    desc: "The AI reads a product label, and fixed rules decide whether it matches. Each mismatch comes with a reason. When the image is unclear, the tool says “Needs review” and a person decides.",
  },
];

const PROTOTYPES: WorkIndexItem[] = [
  { n: "knowunity", to: "/case-study/knowunity", title: "A study tool that asks students to explain it back", sub: "Knowunity · Yummy Labs AI Design Sprint", desc: "A prototype where students show they remember an idea by saying it in their own words." },
  { n: "uxwoman", to: "/case-study/ux-woman", title: "A guide for one New York Medicaid letter", sub: "UX Woman · Six staff interviews", desc: "A guide that helps people see whether a new rule applies to them and what to send. Reader testing is next." },
  { n: "nypl", to: "https://hme222.github.io/MTA_Accessibility_Trip_Planning/", external: true, title: "A transit planner that shows whether the trip home is accessible", sub: "New York Public Library hackathon · with Jacqueline Gordon", desc: "A hackathon prototype, not a live service. I led the product plan and data logic." },
  { n: "grove", to: "/case-study/grove", title: "A plant care app", sub: "FloraGrove · Prototype", desc: "A 37-person survey helped me choose which three of 12 features to build first." },
];

function Grid({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) {
  return (
    <div className="fp-confidence" role="region" aria-label={label} tabIndex={0}>
      <table>
        <caption className="sr-only">{label}</caption>
        <thead><tr>{head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}><th scope="row">{first}</th>{rest.map((c, i) => <td key={c} data-label={head[i + 1]}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MskLearning() {
  usePageTitle("Learning, AI literacy and adoption");
  const rootRef = useRef<HTMLElement>(null);
  useFlagshipReveal(rootRef);

  return (
    <main className="riso-page flagship-page flagship-page--msk" lang="en" ref={rootRef}>
      <RisoDefs />

      <header className="rp-hero fp-hero">
        <CartoField mapSrc="/riso/painted-cartography-01.webp" edition="paint" mapZoom={1.03} mapPosition="58% 48%" mapOpacity={0.9} />
        <div className="rp-hero__content">
          <div className="rp-clearing">
            <h1 className="rp-h1">I build learning that helps people use AI and new technology at{"\u00a0"}work.</h1>
            <p className="rp-sub">
              I’m Hillary Esposito. In six years at Memorial Sloan Kettering, I taught new office staff Epic in class before the 2025 launch and rebuilt their learning tracks with the design team. I watch how people work, then change the training to fit.
            </p>
            <div className="rp-hero__ctas">
              <a className="rp-cta" href="/assets/Hillary_Esposito_MSK_104936_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume for the MSK role<span className="sr-only"> (PDF, opens in new tab)</span></a>
              <a className="rp-cta rp-cta--ghost" href="#blueprint">See the AI literacy blueprint</a>
            </div>
          </div>
        </div>
        <div className="rp-hero__media">
          <div className="rp-headshot"><img src="/assets/about/headshot.jpg" alt="Hillary Esposito" /></div>
        </div>
      </header>

      <section className="rp-section" id="projects" aria-labelledby="work-title">
        <div className="rp-wrap">
          <h2 className="rp-title" id="work-title">Getting new ways of working to stick.</h2>
          <WorkIndex label="Adoption work" items={WORK} showDescriptions />
          <a className="fp-proofLink" href="https://www.mskcc.org/news/hillary-esposito-s-career-path-military-msk" target="_blank" rel="noopener noreferrer">
            <span>Profile · MSK News</span><b className="rp-ext">From the military to Memorial Sloan Kettering</b><span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </section>

      <section className="rp-section" id="training" aria-labelledby="training-title">
        <div className="rp-wrap">
          <h2 className="rp-title" id="training-title">I changed the course to fit the people in it.</h2>
          <div className="fp-redesigns">
            {TRAINING.map((r) => (
              <article key={r.n}>
                <h3>{r.title}</h3>
                <MSKMechanism n={r.n} />
                <p className="fp-redesigns__source">{r.illustration}</p>
                <p className="fp-redesigns__finding">{r.finding}</p>
                <p className="fp-redesigns__change">{r.change}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rp-section" id="blueprint" aria-labelledby="ai-title">
        <div className="rp-wrap">
          <h2 className="rp-title" id="ai-title">AI literacy blueprint: one set of skills, three kinds of work.</h2>
          <p className="rp-lede">This is the AI part of how I’d start a Digital University. Basic digital skills come first, then AI, then data. It’s my own proposal, written from public information. I’d check every line with clinical, technology and compliance leaders.</p>
          <Grid label="AI skills by type of work" head={["Everyone learns", ...TRACKS]} rows={SKILLS.map((s) => [s.skill, ...s.cells])} />
          <h3 className="rp-subhead">How I’d decide what to build</h3>
          <Grid label="How to decide which training requests to take on" head={["Answer", "When", "Example"]} rows={DECISIONS.map((d) => [d.answer, d.when, d.example])} />
          <h3 className="rp-subhead">How it would grow</h3>
          <Grid label="Roadmap for the first two years" head={["When", "What happens", "Who I’d need"]} rows={ROADMAP.map((r) => [r.when, r.what, r.who])} />
          <a className="fp-proofLink" href="/assets/Hillary_Esposito_AI_Literacy_Sample.pdf" target="_blank" rel="noopener noreferrer">
            <span>PDF · One page</span><b className="rp-ext">See a starting plan for a nurse, an administrator and an analyst</b><span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </section>

      <section className="rp-section" id="scorecard" aria-labelledby="score-title">
        <div className="rp-wrap">
          <h2 className="rp-title" id="score-title">Adoption scorecard: did the work change?</h2>
          <p className="rp-lede">Finishing a course doesn’t show that someone can use it. These are the five things I’d track for this program.</p>
          <Grid label="Adoption and evaluation scorecard" head={["Measure", "How I’d check", "What I’d do with it"]} rows={SCORECARD.map((s) => [s.measure, s.check, s.act])} />
        </div>
      </section>

      <section className="rp-section" id="prototypes" aria-labelledby="proto-title">
        <div className="rp-wrap">
          <h2 className="rp-title" id="proto-title">Selected prototypes and research.</h2>
          <WorkIndex label="Selected prototypes and research" items={PROTOTYPES} showDescriptions />
        </div>
      </section>
    </main>
  );
}
