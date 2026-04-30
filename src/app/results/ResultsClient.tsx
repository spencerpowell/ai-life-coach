"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { OceanBars } from "@/components/OceanBars";
import { LinkButton } from "@/components/Button";
import { results } from "@/lib/assessment/results";
import type {
  OceanTrait,
  ScoreResult,
  StoredResultPayload,
  ValueType,
} from "@/lib/assessment/types";

const STORAGE_KEY = "adaptation-engine-result";

const VALID_TYPES: ValueType[] = [
  "structural",
  "expressive",
  "relational",
  "operational",
  "strategic",
];

const FALLBACK_LABELS: Record<OceanTrait, "Low" | "Moderate" | "High"> = {
  O: "Moderate",
  C: "Moderate",
  E: "Moderate",
  A: "Moderate",
  N: "Moderate",
};

function isValueType(v: string | null | undefined): v is ValueType {
  return !!v && (VALID_TYPES as string[]).includes(v);
}

function isScoreResult(value: unknown): value is ScoreResult {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<ScoreResult>;
  return isValueType(candidate.primary);
}

function parseStoredResult(raw: string | null): StoredResultPayload | null {
  if (!raw) return null;

  const parsed = JSON.parse(raw) as unknown;

  // Current shape: metadata plus score. Legacy shape: score stored directly.
  if (
    parsed &&
    typeof parsed === "object" &&
    "score" in parsed &&
    isScoreResult((parsed as { score?: unknown }).score)
  ) {
    return parsed as StoredResultPayload;
  }

  if (isScoreResult(parsed)) {
    return {
      completedAt: "",
      questionCount: 0,
      answers: {},
      score: parsed,
    };
  }

  return null;
}

export function ResultsClient() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const [stored, setStored] = useState<StoredResultPayload | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      setStored(parseStoredResult(raw));
    } catch {
      // ignore — we'll fall back to URL param only
    }
    setHydrated(true);
  }, []);

  const primary: ValueType =
    (stored?.score.primary &&
      isValueType(stored.score.primary) &&
      stored.score.primary) ||
    (isValueType(typeParam) ? typeParam : "structural");

  const copy = results[primary];
  const oceanLabels = stored?.score.oceanLabels ?? FALLBACK_LABELS;
  const secondary = isValueType(stored?.score.secondary)
    ? stored.score.secondary
    : null;

  const showCloseCall = !!(
    stored?.score.closeCall &&
    secondary &&
    secondary !== primary
  );
  const secondaryCopy = secondary ? results[secondary] : null;

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="text-sm text-neutral-500 hover:text-neutral-900"
        >
          ← Home
        </Link>

        <p className="mt-8 text-sm font-medium uppercase tracking-wider text-neutral-500">
          Your read
        </p>

        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
          {copy.shortLabel}
        </h1>

        {showCloseCall && secondaryCopy && (
          <p className="mt-4 rounded-lg bg-neutral-100 px-4 py-3 text-sm text-neutral-700">
            You show strong traits of both <strong>{copy.name}</strong> and{" "}
            <strong>{secondaryCopy.name}</strong>. Read both interpretations — most people work best when they understand the blend.
          </p>
        )}

        {stored?.score.confidenceLabel && (
          <p className="mt-4 text-sm text-neutral-500">
            Confidence signal:{" "}
            <span className="font-medium capitalize">
              {stored.score.confidenceLabel}
            </span>
          </p>
        )}

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            How you tend to create value
          </h2>
          <p className="mt-3 text-neutral-800 leading-relaxed">
            {copy.howYouCreateValue}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            Your directional profile
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            A rough read on five traits that shape how you work. Used here as supporting context, not as a label.
          </p>
          <div className="mt-5">
            <OceanBars labels={oceanLabels} />
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            How AI is likely to affect your kind of work
          </h2>
          <p className="mt-3 text-neutral-800 leading-relaxed">
            {copy.aiInterpretation}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            Directions worth exploring
          </h2>
          <ul className="mt-4 space-y-3">
            {copy.directions.map((d, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-900" />
                <span className="text-neutral-800 leading-relaxed">{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            One thing to do this week
          </h2>
          <p className="mt-3 text-neutral-800 leading-relaxed">
            {copy.nextStep}
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-neutral-200 p-6 sm:p-8 bg-neutral-50">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Coming soon
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Get your personalized AI-era career plan
          </h2>
          <p className="mt-2 text-neutral-700">
            A deeper, custom-built plan based on your specific situation, history, and goals.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-neutral-800">
            <li className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-900" />
              A long-form interpretation of your style, blind spots, and edges.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-900" />
              5–7 specific roles or directions matched to your profile.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-900" />
              A 90-day plan with weekly actions, not vague advice.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-900" />
              Specific AI workflows to adopt for your kind of work.
            </li>
            <li className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-900" />
              A second-opinion read on a real decision you&apos;re facing.
            </li>
          </ul>
          <button
            type="button"
            disabled
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-neutral-300 px-6 py-3 text-base font-medium text-neutral-500 cursor-not-allowed"
          >
            Coming Soon
          </button>
        </section>

        <div className="mt-10 flex items-center gap-4">
          <LinkButton href="/assessment" variant="secondary">
            Retake the assessment
          </LinkButton>
          <Link
            href="/"
            className="text-sm text-neutral-600 hover:text-neutral-900"
          >
            Back to home
          </Link>
        </div>

        {!hydrated && (
          <p className="sr-only" aria-live="polite">
            Loading your result.
          </p>
        )}
      </div>
    </main>
  );
}
