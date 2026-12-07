import React, { useEffect, useState } from "react";
import { MSK_COPY, type MskCopy } from "../data/mskCaseStudy";

/**
 * Sustainment, drawn as survival.
 *
 * The previous treatment was three cards reading "Two system upgrades",
 * "Became the default", "Three leadership transitions". Each was a label, not
 * a claim — a reader had to assemble the point themselves, and the point is
 * the whole reason the section exists.
 *
 * Sustainment is a claim about time: the thing kept running past the events
 * that normally kill an internal tool. That is a shape, so it is drawn as one.
 * Each system gets a lane; the coral ticks are what happened after launch; the
 * line continues past all of them.
 *
 * Decorative — the same three facts sit in the list beside it as real text, so
 * this is aria-hidden rather than read out twice.
 */

type Lane = {
  name: string;
  /** Events survived, as a fraction of the lane's length. */
  events: { at: number; label: string }[];
  outcome: string;
};

// Lane data now lives in data/mskCaseStudy.ts so it can localise.

// Two drawings, not one scaled one. The wide layout is 760 units across, so
// at phone width its 8.5-unit labels rendered at ~4px (motion review
// 2026-10-12). The compact layout is drawn for ~330px: half as wide, bigger
// type, event labels alternating above and below the line so they can't
// collide, and the outcome on its own line under the run.
// Type audit 2026-11-19: the smallest labels measured 10.7 px (1440) and 10.2 px
// (390), under the 13 px label floor. WIDE's small labels went 8.5 -> 10.5 units
// (about 13 px at desktop width); COMPACT was redrawn 330 units wide so it sits
// near 1:1 on a phone, with 13.5-unit labels.
// 2026-12-01 (Hillary, three-size type scale): every label is 16 units and each drawing is
// painted at 1 unit = 1 px (the svg's inline width), so labels render at exactly 16px.
// The wide drawing is used when the column is wide enough to hold it (viewport over
// COMPACT_QUERY); the compact one, drawn for ~330px, is used below that and on small plates.
const WIDE = { W: 920, LANE_H: 100, LINE_X1: 640, LINE_OFF: 54, nameSize: 16, smallSize: 16, outcomeSize: 16 };
const COMPACT = { W: 290, LANE_H: 136, LINE_X1: 266, LINE_OFF: 60, nameSize: 16, smallSize: 16, outcomeSize: 16 };
// About's two-column row: the compact drawing at desktop width, and a still narrower
// one at phone width (selected with the `tight` prop).
const TIGHT_PHONE = { W: 290, LANE_H: 136, LINE_X1: 266, LINE_OFF: 60, nameSize: 16, smallSize: 16, outcomeSize: 16 };
const LINE_X0 = 4;
const COMPACT_QUERY = "(max-width: 1040px)";


/**
 * @status: stable
 * @purpose: Decorative SVG of per-system survival lanes marking events each MSK system outlasted, used on the MSK case study page. Purely decorative, not a data visualization others should extend — for an actual before/after comparison use MSKMechanism or MSKServiceBlueprint instead. Also used on About, with the `tight` prop for a small plate.
 */
export default function MSKSustainment({ copy = MSK_COPY.en.sustainment, tight = false }: {
  copy?: MskCopy["sustainment"];
  /** Use the compact drawing at every width (and a narrower one on phones). For small plates. */
  tight?: boolean;
}) {
  const [narrow, setCompact] = useState(() => (
    typeof window !== "undefined" && (window.matchMedia?.(COMPACT_QUERY).matches ?? false)
  ));
  useEffect(() => {
    const query = window.matchMedia?.(COMPACT_QUERY);
    if (!query) return;
    const onChange = (event: MediaQueryListEvent) => setCompact(event.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);
  const compact = tight || narrow;
  const { W, LANE_H, LINE_X1, LINE_OFF, nameSize, smallSize, outcomeSize } = tight ? (narrow ? TIGHT_PHONE : COMPACT) : (narrow ? COMPACT : WIDE);
  const LANES = copy.lanes;
  const H = LANE_H * LANES.length;
  return (
    <div className="fp-sustainment" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} style={{ width: W, maxWidth: "100%", height: "auto" }} role="presentation" focusable="false">
        {LANES.map((lane, index) => {
          const y = index * LANE_H;
          const lineY = y + LINE_OFF;
          return (
            <g key={lane.name}>
              <text x={LINE_X0} y={y + 16} fontSize={nameSize} fontWeight="700" fill="currentColor">
                {lane.name}
              </text>

              {/* The run itself. */}
              <line x1={LINE_X0} y1={lineY} x2={LINE_X1} y2={lineY} stroke="var(--green)" strokeWidth="2" />
              <circle cx={LINE_X0 + 3} cy={lineY} r="4.5" fill="var(--green)" />
              <text x={LINE_X0} y={lineY + (compact ? 26 : 22)} fontSize={smallSize} fill="currentColor" fillOpacity="0.5">
                {copy.shipped}
              </text>

              {/* What it survived. */}
              {lane.events.map((event, i) => {
                const x = LINE_X0 + (LINE_X1 - LINE_X0) * event.at;
                const below = compact && i % 2 === 1;
                return (
                  <g key={`${event.label}-${i}`}>
                    <line x1={x} y1={lineY - 9} x2={x} y2={lineY + 9} stroke="var(--coral)" strokeWidth="2" />
                    <text x={x} y={below ? lineY + 26 : lineY - 15} fontSize={smallSize} textAnchor="middle" fill="var(--coral)">
                      {event.label}
                    </text>
                  </g>
                );
              })}

              {/* Still going. */}
              <path
                d={`M${LINE_X1},${lineY} l12,0 M${LINE_X1 + 6},${lineY - 4.5} l6,4.5 l-6,4.5`}
                fill="none"
                stroke="var(--green)"
                strokeWidth="2"
              />
              <text
                x={compact ? LINE_X0 : LINE_X1 + 18}
                y={compact ? lineY + 56 : lineY + 5}
                fontSize={outcomeSize}
                fontWeight="700"
                fill="var(--green)"
              >
                {lane.outcome}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
