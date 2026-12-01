import {
  SEC,
  Qs,
  factById,
  loadState,
  optionsFor,
  type AssessmentState,
} from '@/lib/assessment/model';

export type Criticality = 'high' | 'moderate' | 'low';

export type ReportSystem = {
  id: string;
  name: string;
  group: string;
  /** Burden as a percentage, 0 to 100: higher means more imbalance */
  score: number;
  /** Average answer on the 0 to 3 scale of the questionnaire */
  burden: number;
  criticality: Criticality;
  items: { item: string; response: string }[];
};

export type Report = {
  overall: number;
  band: Criticality;
  systems: ReportSystem[];
  isComplete: boolean;
  /** Titles of the health discoveries collected along the way */
  facts: string[];
};

/** Scores are burden percentages, as in the Autonomic Wellness report: higher means more imbalance */
export const criticalityOf = (score: number): Criticality =>
  score >= 50 ? 'high' : score >= 25 ? 'moderate' : 'low';

/**
 * Scores each Nutritional Assessment chapter from the saved answers. Every answer is placed on the
 * questionnaire's 0 to 3 scale; the burden index is the average and the score is that burden as a percentage.
 * Chapter 1 (Medical history) is context for the coach, so it is not scored.
 */
export function buildReport(s: AssessmentState = loadState()): Report {
  const systems: ReportSystem[] = SEC.slice(1).map((sec) => {
    const values: number[] = [];
    const items: ReportSystem['items'] = [];
    for (const q of Qs.filter((x) => x.sectionIndex === sec.si)) {
      const v = s.answers[q.index];
      if (v === undefined || v === null) continue;
      if (q.kind === 'quick') {
        const legend = q.legend ?? [];
        const top = Math.max(1, legend.length - 1);
        for (const [r, j] of Object.entries(v as Record<number, number>)) {
          values.push((j / top) * 3);
          items.push({
            item: q.rows?.[Number(r)] ?? '',
            response: legend[j]?.[1] || legend[j]?.[0],
          });
        }
      } else if (typeof v === 'number') {
        const opts = optionsFor(q);
        values.push((v / Math.max(1, opts.length - 1)) * 3);
        items.push({ item: q.title, response: opts[v] });
      }
    }
    const burden = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
    const score = Math.round((burden / 3) * 100);
    return {
      id: sec.id,
      name: sec.name,
      group: sec.insight,
      score,
      burden,
      criticality: criticalityOf(score),
      items: items.map((i) => ({ ...i, item: i.item.replace(/\{([^|}]+)\|[^}]+\}/g, '$1') })),
    };
  });
  const overall = systems.length
    ? Math.round(systems.reduce((a, x) => a + x.score, 0) / systems.length)
    : 0;
  return {
    overall,
    band: criticalityOf(overall),
    systems,
    isComplete: SEC.every((x) => s.earned.includes(x.si)),
    facts: s.facts.map((f) => factById(f.id)?.t).filter((t): t is string => !!t),
  };
}
