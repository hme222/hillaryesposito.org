import React from "react";
import { Link } from "react-router-dom";

export type WorkIndexItem = {
  /** Stable key for the row and its description id, such as "01". Not displayed. */
  n: string;
  title: string;
  /** One line: the organization and the kind of work. Omit when the title already names it. */
  sub?: string;
  /** An outcome that belongs in the default reading path, with its attribution. */
  result?: { lead: string; outcome: string };
  /** What the case study shows. Appears on hover or focus, and is read by screen readers as the link's description. */
  desc: string;
  to: string;
  /** Opens off-site in a new tab (a plain link instead of a route). */
  external?: boolean;
  /** Optional picture shown to the right of the row. Decorative: the row's title already names the case. */
  visual?: React.ReactNode;
};

/**
 * @status: stable
 * @purpose: An index of case studies on Home. A linked row shows the title, context, optional result and picture. A longer description appears on hover or keyboard focus. Use EvidenceField for evidence inside a case and HomeFold for a closed section. Only off-site rows show an arrow.
 */
export default function WorkIndex({ items, label, total }: {
  /** Names the list for screen readers. */
  label: string;
  /** Shown above the list, such as "Five case studies". Omit for a continuation list. */
  total?: string;
  items: WorkIndexItem[];
}) {
  return (
    <div className="rp-index">
      {total ? <p className="rp-index__total">{total}</p> : null}
      <ul className="rp-index__list" aria-label={label}>
        {items.map((item) => {
          const descriptionId = `work-index-${item.n}-desc`;
          const titleId = `work-index-${item.n}-title`;
          const content = (
            <>
              <span className="rp-index__main">
                <h3 className="rp-index__title" id={titleId}>{item.title}</h3>
                {item.sub ? <span className="rp-index__sub">{item.sub}</span> : null}
                {item.result && (
                  <span className="rp-index__result">
                    {item.result.lead} <strong>{item.result.outcome}</strong>
                  </span>
                )}
                <span className="rp-index__desc" id={descriptionId}>{item.desc}</span>
              </span>
              {item.visual ? <span className="rp-index__visual" aria-hidden="true">{item.visual}</span> : null}
            </>
          );
          return (
            <li key={item.n}>
              {item.external ? (
                <a className="rp-index__row" href={item.to} target="_blank" rel="noopener noreferrer" aria-labelledby={titleId} aria-describedby={descriptionId}>
                  {content}
                  <span className="rp-index__arrow" aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <Link className={`rp-index__row${item.visual ? " rp-index__row--visual" : ""}`} to={item.to} aria-labelledby={titleId} aria-describedby={descriptionId}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
