/**
 * The numbers on the MSK page are the same in English and Spanish.
 *
 * mskCaseStudy.ts says every claim must exist in both locales with identical
 * numbers. This walks both copies side by side and compares the digits found
 * in each piece of text, so a figure changed in one language and not the other
 * fails here instead of reaching a reader. Separators are ignored (22,937 and
 * 22.937 match), and so is word order.
 */
import { MSK_COPY } from "./mskCaseStudy";

const digits = (s: string) => (s.match(/\d[\d.,]*/g) ?? []).map((t) => t.replace(/[.,]/g, "")).sort();

function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [];
}

describe("MSK copy: English and Spanish agree on every number", () => {
  const en = new Map(leaves(MSK_COPY.en));
  const es = new Map(leaves(MSK_COPY.es));

  it("has the same text slots in both languages", () => {
    expect([...es.keys()].sort()).toEqual([...en.keys()].sort());
  });

  it("uses the same digits in each slot", () => {
    const differ = [...en].filter(([path, text]) => JSON.stringify(digits(text)) !== JSON.stringify(digits(es.get(path) ?? ""))).map(([path, text]) => `${path}: "${text}" vs "${es.get(path)}"`);
    expect(differ).toEqual([]);
  });
});
