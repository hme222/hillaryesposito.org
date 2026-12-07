import React from "react";
import { useLanguage } from "../app/LanguageContext";

/**
 * The three logistics moves, drawn.
 *
 * These are abstracted schematics, not real military systems, maps, or
 * locations. Nothing here depicts an actual site, route, or unit position —
 * each drawing shows only the *shape* of a change Hillary has already stated
 * publicly (the warehouse move, one shared protocol across seven aid stations
 * in three countries, shared real-time order status). Anything more
 * specific would be both invented and inappropriate to publish.
 *
 * Decorative: the finding and change text sits beside each one, so these are
 * aria-hidden rather than repeating the same sentence to a screen reader.
 *
 * Redrawn 2026-12-01 (Hillary, three-size type scale): the words are real HTML text
 * at the 16px small size, in sentence case, instead of SVG text that scaled down with
 * the drawing to 9-12px. Only the shapes are SVG, and they carry no text.
 */

import "../styles/logistics-mechanism.css";

const LABELS = {
  en: {
    moveBefore: "Before: supply point far back",
    moveAfter: "After: moved forward",
    supply: "supply",
    aid: "aid",
    moveResult: "months → weeks",
    protocolBefore: "Before: seven ways of asking",
    protocolAfter: "After: one protocol",
    protocolResult: "3 countries, one format",
    statusBefore: "Before: no one sees order status",
    stockout: "stockout",
    statusAfter: "After: shared real-time status",
    statusResult: "60% less spend",
  },
  es: {
    moveBefore: "Antes: punto de abastecimiento lejos",
    moveAfter: "Después: más cerca del frente",
    supply: "almacén",
    aid: "puesto",
    moveResult: "meses → semanas",
    protocolBefore: "Antes: siete formas de pedir",
    protocolAfter: "Después: un solo protocolo",
    protocolResult: "3 países, un formato",
    statusBefore: "Antes: nadie ve el estado del pedido",
    stockout: "agotado",
    statusAfter: "Después: estado compartido en tiempo real",
    statusResult: "60% menos gasto",
  },
};
type Labels = typeof LABELS.en;

function WarehouseMove({ l }: { l: Labels }) {
  // The supply point sat far from the aid stations it served. Moving it forward
  // shortened every run that followed.
  return (
    <div className="lm">
      <div className="lm__block is-before">
        <p className="lm__tag">{l.moveBefore}</p>
        <div className="lm__row"><i className="lm__dot" /><i className="lm__line is-dashed" /></div>
        <div className="lm__ends"><span>{l.supply}</span><span>{l.aid}</span></div>
      </div>
      <div className="lm__block is-after">
        <p className="lm__tag">{l.moveAfter}</p>
        <div className="lm__row"><i className="lm__gap" /><i className="lm__dot" /><i className="lm__line" /></div>
        <div className="lm__ends lm__ends--forward"><span>{l.supply}</span><span>{l.aid}</span></div>
        <p className="lm__result">{l.moveResult}</p>
      </div>
    </div>
  );
}

function OneProtocol({ l }: { l: Labels }) {
  // Seven aid stations across three countries, each previously reporting its
  // own way. One protocol replaced the improvisation.
  const stations = [0, 1, 2, 3, 4, 5, 6];
  return (
    <div className="lm">
      <div className="lm__block is-before">
        <p className="lm__tag">{l.protocolBefore}</p>
        <div className="lm__dots">{stations.map((i) => <i key={i} className="lm__dot is-hollow" />)}</div>
      </div>
      <div className="lm__block is-after">
        <p className="lm__tag">{l.protocolAfter}</p>
        <div className="lm__dots is-joined">{stations.map((i) => <i key={i} className="lm__dot" />)}</div>
        <p className="lm__result">{l.protocolResult}</p>
      </div>
    </div>
  );
}

function Forecasting({ l }: { l: Labels }) {
  // Ordering moved from reacting to a shortage to projecting from weekly and
  // monthly consumption.
  const bars = [24, 34, 20, 40, 28, 44, 30];
  return (
    <div className="lm">
      <div className="lm__block is-before">
        <p className="lm__tag">{l.statusBefore}</p>
        <div className="lm__row"><i className="lm__line is-dashed" /><i className="lm__dot" /><span className="lm__stockout">{l.stockout}</span></div>
      </div>
      <div className="lm__block is-after">
        <p className="lm__tag">{l.statusAfter}</p>
        <div className="lm__row lm__row--bars">
          <span className="lm__bars">
            {bars.map((h, i) => <i key={i} style={{ height: `${h}px`, opacity: 0.35 + (i % 3) * 0.2 }} />)}
          </span>
          <i className="lm__line lm__line--short" />
        </div>
        <p className="lm__result">{l.statusResult}</p>
      </div>
    </div>
  );
}

const MAP: Record<string, (props: { l: Labels }) => React.ReactElement> = {
  "01": WarehouseMove,
  "02": OneProtocol,
  "03": Forecasting,
};

/**
 * @status: stable
 * @purpose: Renders one of three decorative before/after diagrams (shapes only, with real 16px HTML text for every label) (warehouse move, shared protocol, order statusting) illustrating a medical-logistics redesign, selected by the `n` prop; used on the logistics case study page.
 */
export default function LogisticsMechanism({ n }: { n: string }) {
  const { lang } = useLanguage();
  const Diagram = MAP[n];
  if (!Diagram) return null;
  return (
    <div className="fp-mechanism" aria-hidden="true">
      <Diagram l={lang === "es" ? LABELS.es : LABELS.en} />
    </div>
  );
}
