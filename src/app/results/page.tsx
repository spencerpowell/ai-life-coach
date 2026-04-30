import type { Metadata } from "next";
import { Suspense } from "react";
import { ResultsClient } from "./ResultsClient";

export const metadata: Metadata = {
  title: "Your result — Adaptation Engine",
  description:
    "A directional read on how you create value and how AI is likely to threaten or amplify it.",
};

export default function ResultsPage() {
  return (
    <Suspense fallback={null}>
      <ResultsClient />
    </Suspense>
  );
}
