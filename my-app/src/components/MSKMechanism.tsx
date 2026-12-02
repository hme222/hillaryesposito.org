import React from "react";
import "../styles/logistics-mechanism.css";
import { MSK_COPY, type MskCopy } from "../data/mskCaseStudy";

type L = MskCopy["redesigns"]["mechanismLabels"];

/**
 * The mechanism under each of the MSK redesigns, drawn. The filing diagram
 * ("01") was cut 2026-11-17 with the filing card it sat in.
 *
 * These are diagrams, not screenshots. None of the three shipped systems can be
 * shown as pixels — they were internal MSK tools — and inventing screens would
 * break the page's own labelling discipline. What can be shown honestly is the
 * mechanism each redesign changed, which is the part the prose was describing.
 *
 * Decorative: the finding and change text sits beside each one, so these are
 * aria-hidden rather than repeating the same sentence to a screen reader.
 *
 * Redrawn 2026-12-01 (Hillary, three-size type scale): labels are real HTML text at 16px
 * in sentence case, not SVG text that scaled down with the drawing. The shapes are plain
 * HTML bars and dots, styled by logistics-mechanism.css (shared with LogisticsMechanism).
 */

/** "BEFORE · LEGAL LANGUAGE" becomes "Before: legal language". */
function tag(label: string): string {
  const [state, ...rest] = label.split(" · ");
  const s = state.toLowerCase();
  const head = s.charAt(0).toUpperCase() + s.slice(1);
  return rest.length ? `${head}: ${rest.join(" · ").toLowerCase()}` : head;
}

function Certification({ l }: { l: L }) {
  // REPLACED 2026-08-03. This used to draw a 90/60/30-day expiry alerting
  // timeline, which described a certification dashboard that was never built.
  // The actual work was a format change: dense legal prose rewritten into steps
  // a clinician could follow. So the drawing is the shape of that rewrite.
  const before = [54, 48, 54, 46, 54];
  const after = [62, 50, 56];
  return (
    <div className="lm">
      <div className="lm__block is-before">
        <p className="lm__tag">{tag(l.beforeProse)}</p>
        <div className="lm__bar-stack">
          {before.map((w, i) => <i key={i} className="lm__bar" style={{ width: `${w}%` }} />)}
        </div>
        <p className="lm__note">{l.denseBlock}</p>
      </div>
      <div className="lm__block is-after">
        <p className="lm__tag">{tag(l.afterSteps)}</p>
        {after.map((w, i) => (
          <div className="lm__row" key={i}>
            <i className="lm__dot" />
            <i className="lm__bar lm__bar--after" style={{ width: `${w}%` }} />
            <span className="lm__step">{`step ${i + 1}`}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Onboarding({ l }: { l: L }) {
  // REPLACED 2026-08-03. This drew five department checklists collapsing into
  // one path gated on safety prerequisites before patient contact — a clinician
  // onboarding flow that never existed. The real program trained new
  // administrative support staff, and the design problem was the opposite
  // shape: not many paths converging, but one path that had to open up to meet
  // cohorts arriving with very different starting points.
  // 2026-11-19 (synthesis-lens review): the drawing showed only the Before, with
  // the After as a footnote. It now draws both: one shared course, then a
  // separate path per group. No durations per group are drawn; none are known.
  const groups = ["new to the systems", "some exposure", "already fluent"];
  return (
    <div className="lm">
      <div className="lm__block is-before">
        <p className="lm__tag">{tag(l.beforeCohort)}</p>
        <div className="lm__merge">
          <ul className="lm__groups">
            {groups.map((g) => <li key={g}><i className="lm__dot" />{g}</li>)}
          </ul>
          <span className="lm__join" aria-hidden="true" />
          <i className="lm__line is-dashed lm__line--solid" />
          <i className="lm__dot" />
        </div>
        <p className="lm__note">{l.sameStandard}</p>
      </div>
      <div className="lm__block is-after">
        <p className="lm__tag">{tag(l.afterCohort)}</p>
        {groups.map((g) => (
          <div className="lm__row lm__row--group" key={g}>
            <i className="lm__dot" />
            <span className="lm__group">{g}</span>
            <i className="lm__line" />
          </div>
        ))}
      </div>
    </div>
  );
}

const MAP: Record<string, (props: { l: L }) => React.ReactElement> = {
  "02": Certification,
  "03": Onboarding,
};

/**
 * @status: stable
 * @purpose: Renders one of two decorative before/after diagrams (shapes only, real 16px HTML text for every label) (certification "02", onboarding "03", each drawing both its Before and its After) illustrating the MSK redesign mechanism, selected by the `n` prop; used on the MSK case study page. Pick this for a static before/after diagram — for actor-lane handoffs use MSKServiceBlueprint, for the interactive 3D version use MSKSystemMap. LogisticsMechanism is the same pattern for the logistics case study; they share logistics-mechanism.css — check before adding a third.
 */
export default function MSKMechanism({ n, labels = MSK_COPY.en.redesigns.mechanismLabels }: { n: string; labels?: L }) {
  const Diagram = MAP[n];
  if (!Diagram) return null;
  return (
    <div className="fp-mechanism" aria-hidden="true">
      <Diagram l={labels} />
    </div>
  );
}
