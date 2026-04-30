"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProgressBar } from "@/components/ProgressBar";
import { questions } from "@/lib/assessment/questions";
import { scoreAnswers } from "@/lib/assessment/score";
import type { StoredResultPayload } from "@/lib/assessment/types";

const STORAGE_KEY = "adaptation-engine-result";

type Stage = "intro" | "question" | "submitting";

export function AssessmentClient() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const total = questions.length;
  const q = questions[index];
  const selected = q ? answers[q.id] : undefined;

  const goNext = () => {
    if (index < total - 1) {
      setIndex(index + 1);
    } else {
      submit();
    }
  };

  const goBack = () => {
    if (index > 0) setIndex(index - 1);
  };

  const submit = () => {
    setStage("submitting");
    const result = scoreAnswers(questions, answers);
    if (typeof window !== "undefined") {
      try {
        const payload: StoredResultPayload = {
          completedAt: new Date().toISOString(),
          questionCount: questions.length,
          answers,
          score: result,
        };

        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // storage may be unavailable; results page falls back gracefully
      }
    }
    router.push(`/results?type=${result.primary}`);
  };

  if (stage === "intro") {
    return (
      <main className="min-h-screen bg-white text-neutral-900">
        <div className="mx-auto max-w-xl px-5 py-12 sm:py-20">
          <Link
            href="/"
            className="text-sm text-neutral-500 hover:text-neutral-900"
          >
            ← Back
          </Link>
          <h1 className="mt-8 text-3xl sm:text-4xl font-semibold tracking-tight">
            A short read on how you create value.
          </h1>
          <div className="mt-6 space-y-4 text-neutral-800 leading-relaxed">
            <p>
              Twelve questions. Five to eight minutes. No right answers — just answer honestly based on how you actually work, not how you think you should.
            </p>
            <p>
              At the end you&apos;ll get a read on your dominant <em>value-creation style</em>, a directional personality profile, and a short interpretation of how AI is likely to threaten or amplify the kind of work you do best.
            </p>
            <p className="text-sm text-neutral-500">
              This is a planning tool, not a clinical assessment. Treat the result as a useful frame, not a verdict.
            </p>
          </div>
          <div className="mt-10">
            <Button onClick={() => setStage("question")}>Start</Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-neutral-900 flex flex-col">
      <div className="sticky top-0 bg-white/90 backdrop-blur border-b border-neutral-200">
        <div className="mx-auto max-w-xl px-5 py-4">
          <ProgressBar current={index + 1} total={total} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-5 py-8 sm:py-12 flex-1">
        <h2 className="text-2xl sm:text-3xl font-semibold leading-snug tracking-tight">
          {q.prompt}
        </h2>

        <div className="mt-6 space-y-3">
          {q.options.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                }
                className={`w-full text-left rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400"
                }`}
              >
                <span className="text-base leading-relaxed">{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            onClick={goBack}
            disabled={index === 0}
          >
            Back
          </Button>
          <Button
            onClick={goNext}
            disabled={!selected || stage === "submitting"}
          >
            {index === total - 1 ? "See my result" : "Next"}
          </Button>
        </div>
      </div>
    </main>
  );
}
