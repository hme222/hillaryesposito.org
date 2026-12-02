import React from "react";
import "../../styles/restock-range.css";

/**
 * @status: stable
 * @purpose: Two range bars on one weeks axis for the Logistics result: restocking the seven aid stations took 1–2 months before the warehouse move (red, the thing that changed) and 1–2 weeks after (ink). One month is drawn as about 4.3 weeks, and the figure says so. Has a visible caption and a text summary for screen readers. Pick this for a before and after time range; for single big numbers use EvidenceField, and for the move itself use LogisticsMoveMap.
 */
const WEEKS_PER_MONTH = 4.3;
const AXIS_MAX = 9;
const TICKS = [0, 2, 4, 6, 8];

const pct = (weeks: number) => `${(weeks / AXIS_MAX) * 100}%`;

type Row = { id: string; label: string; from: number; to: number; text: string; changed: boolean };

const ROWS: Row[] = [
  { id: "before", label: "Before the move", from: 1 * WEEKS_PER_MONTH, to: 2 * WEEKS_PER_MONTH, text: "1–2 months", changed: true },
  { id: "after", label: "After the move", from: 1, to: 2, text: "1–2 weeks", changed: false },
];

export default function RestockRange() {
  return (
    <figure className="rr" data-evidence="true">
      <figcaption className="rr__cap">Time to restock the seven aid stations</figcaption>
      <div className="rr__plot" aria-hidden="true">
        {ROWS.map((r) => (
          <div className="rr__row" key={r.id}>
            <span className="rr__label">{r.label}</span>
            <span className="rr__track">
              {TICKS.map((t) => <u className="rr__grid" key={t} style={{ left: pct(t) }} />)}
              <i className={`rr__bar${r.changed ? " is-before" : ""}`} style={{ left: pct(r.from), width: pct(r.to - r.from) }} />
              <b className="rr__val" style={{ left: pct(r.to) }}>{r.text}{!r.changed ? <em className="rr__chip">about 85% faster</em> : null}</b>
            </span>
          </div>
        ))}
        <div className="rr__axis">
          <span className="rr__label" />
          <span className="rr__ticks">
            {TICKS.map((t) => <span key={t} style={{ left: pct(t) }}>{t}</span>)}
          </span>
        </div>
        <p className="rr__unit">Weeks</p>
      </div>
      <p className="rr__note">One month is drawn as about 4.3 weeks. Both ranges come from my Officer Evaluation Report; records of how they were measured were not kept.</p>
      <p className="sr-only">Before the warehouse move, restocking took 1 to 2 months. After, it took 1 to 2 weeks, about 85% faster.</p>
    </figure>
  );
}
