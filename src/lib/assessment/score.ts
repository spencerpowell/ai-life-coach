import type {
  AnswerOption,
  OceanScores,
  OceanTrait,
  Question,
  ScoreResult,
  ScoreLevel,
  TypeScores,
  ValueType,
} from "./types";

const TYPE_ORDER: ValueType[] = [
  "structural",
  "expressive",
  "relational",
  "operational",
  "strategic",
];

const TRAIT_ORDER: OceanTrait[] = ["O", "C", "E", "A", "N"];

const emptyTypeScores = (): TypeScores => ({
  structural: 0,
  expressive: 0,
  relational: 0,
  operational: 0,
  strategic: 0,
});

const emptyOceanScores = (): OceanScores => ({
  O: 0,
  C: 0,
  E: 0,
  A: 0,
  N: 0,
});

// Tie-breaker preference per type, derived from the OCEAN signal table.
// Score = sum of trait scores weighted by these coefficients.
// Used only when the top two type scores are essentially equal.
const TYPE_OCEAN_AFFINITY: Record<ValueType, Partial<Record<OceanTrait, number>>> = {
  structural: { C: 2, O: 1, E: -1 },
  expressive: { O: 2, N: 1, C: -1 },
  relational: { A: 2, E: 1, C: -1 },
  operational: { C: 2, O: -1, E: -1 },
  strategic: { O: 2, C: 1, A: -1 },
};

function labelTrait(value: number, max: number): ScoreLevel {
  if (max === 0) return "Moderate";
  const pct = value / max;
  if (pct <= 0.33) return "Low";
  if (pct <= 0.66) return "Moderate";
  return "High";
}

export function scoreAnswers(
  questions: Question[],
  answers: Record<string, string>,
): ScoreResult {
  const typeScores = emptyTypeScores();
  const oceanScores = emptyOceanScores();

  for (const q of questions) {
    const answerId = answers[q.id];
    if (!answerId) continue;
    const option: AnswerOption | undefined = q.options.find(
      (o) => o.id === answerId,
    );
    if (!option) continue;

    for (const t of TYPE_ORDER) {
      const delta = option.types[t];
      if (delta) typeScores[t] += delta;
    }
    for (const trait of TRAIT_ORDER) {
      const delta = option.ocean[trait];
      if (delta) oceanScores[trait] += delta;
    }
  }

  // Compute label bounds dynamically — use the theoretical max for OCEAN
  // by summing the largest possible positive contribution per question.
  const oceanMax: OceanScores = emptyOceanScores();
  for (const q of questions) {
    for (const trait of TRAIT_ORDER) {
      const best = Math.max(
        0,
        ...q.options.map((o) => o.ocean[trait] ?? 0),
      );
      oceanMax[trait] += best;
    }
  }

  const oceanLabels: Record<OceanTrait, ScoreLevel> = {
    O: labelTrait(oceanScores.O, oceanMax.O),
    C: labelTrait(oceanScores.C, oceanMax.C),
    E: labelTrait(oceanScores.E, oceanMax.E),
    A: labelTrait(oceanScores.A, oceanMax.A),
    N: labelTrait(oceanScores.N, oceanMax.N),
  };

  const affinity = (type: ValueType) => {
    const w = TYPE_OCEAN_AFFINITY[type];
    let s = 0;
    for (const trait of TRAIT_ORDER) {
      const coef = w[trait] ?? 0;
      s += coef * oceanScores[trait];
    }
    return s;
  };

  const rankedByTypeScore = TYPE_ORDER.slice().sort((a, b) => {
    const scoreGap = typeScores[b] - typeScores[a];
    if (scoreGap !== 0) return scoreGap;

    const affinityGap = affinity(b) - affinity(a);
    if (affinityGap !== 0) return affinityGap;

    return a.localeCompare(b);
  });

  const primary = rankedByTypeScore[0];
  const secondary: ValueType | null = rankedByTypeScore[1] ?? null;

  const top = typeScores[primary];
  const second = secondary ? typeScores[secondary] : 0;

  // "Within 10%" = absolute gap is small relative to the top score.
  const gap = top === 0 ? 0 : (top - second) / top;
  const closeCall = top > 0 && gap <= 0.1;
  const confidenceLabel =
    closeCall ? "blended" : gap >= 0.25 ? "high" : "moderate";

  return {
    primary,
    secondary,
    closeCall,
    confidenceLabel,
    typeScores,
    oceanScores,
    oceanLabels,
  };
}
