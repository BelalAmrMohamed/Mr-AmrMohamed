// CEFR level + per-skill score for placement tests.
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const SKILLS = { grammar_vocab: 'Grammar & vocabulary', critical: 'Critical thinking', inference: 'Inference & reference' };
export const DEFAULT_THRESHOLDS = { A2: 20, B1: 35, B2: 52, C1: 70, C2: 85 };

/** Strictly increasing whole percentages, or the defaults. */
export function cleanThresholds(raw) {
  let last = 0;
  const out = {};
  for (const l of LEVELS.slice(1)) {
    const n = Math.round(Number(raw?.[l]));
    if (!(n > last && n <= 100)) return { ...DEFAULT_THRESHOLDS };
    out[l] = last = n;
  }
  return out;
}

export function placementResult(thresholds, questions, answers) {
  const byQ = new Map(answers.map((a) => [a.question_id, Number(a.points_awarded) || 0]));
  let got = 0;
  let max = 0;
  const sk = {};
  for (const q of questions) {
    const p = Number(q.points) || 0;
    const g = byQ.get(q.id) || 0;
    got += g;
    max += p;
    if (SKILLS[q.skill]) {
      const s = (sk[q.skill] ||= { got: 0, max: 0 });
      s.got += g;
      s.max += p;
    }
  }
  const pct = max ? (got / max) * 100 : 0;
  const t = cleanThresholds(thresholds);
  return {
    level: LEVELS.slice(1).reduce((lv, l) => (pct >= t[l] ? l : lv), 'A1'),
    skills: Object.entries(sk).map(([k, s]) => ({ name: SKILLS[k], score: s.got, max: s.max })),
  };
}
