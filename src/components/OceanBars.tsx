import type { OceanTrait } from "@/lib/assessment/types";

type Label = "Low" | "Moderate" | "High";

const TRAIT_NAMES: Record<OceanTrait, string> = {
  O: "Openness",
  C: "Conscientiousness",
  E: "Extraversion",
  A: "Agreeableness",
  N: "Emotional Sensitivity",
};

const TRAIT_DESCRIPTIONS: Record<OceanTrait, string> = {
  O: "Curiosity, abstraction, comfort with new ideas.",
  C: "Discipline, follow-through, attention to quality.",
  E: "Energy from people, expressiveness, social initiative.",
  A: "Warmth, cooperation, empathy in working with others.",
  N: "Sensitivity to mood and emotional texture (often correlated with depth).",
};

const LABEL_FILL: Record<Label, string> = {
  Low: "w-1/3",
  Moderate: "w-2/3",
  High: "w-full",
};

type Props = {
  labels: Record<OceanTrait, Label>;
};

export function OceanBars({ labels }: Props) {
  const order: OceanTrait[] = ["O", "C", "E", "A", "N"];
  return (
    <div className="space-y-4">
      {order.map((trait) => {
        const label = labels[trait];
        return (
          <div key={trait}>
            <div className="flex items-baseline justify-between mb-1">
              <div>
                <span className="font-medium text-neutral-900">
                  {TRAIT_NAMES[trait]}
                </span>
                <span className="ml-2 text-sm text-neutral-500">
                  {TRAIT_DESCRIPTIONS[trait]}
                </span>
              </div>
              <span className="text-sm font-medium text-neutral-700 ml-3 shrink-0">
                {label}
              </span>
            </div>
            <div className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
              <div
                className={`h-full bg-neutral-900 ${LABEL_FILL[label]}`}
              />
            </div>
          </div>
        );
      })}
      <p className="text-xs text-neutral-500 pt-2">
        Shown as directional ranges, not raw scores. This is a planning tool, not a clinical instrument.
      </p>
    </div>
  );
}
