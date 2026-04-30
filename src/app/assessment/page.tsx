import type { Metadata } from "next";
import { AssessmentClient } from "./AssessmentClient";

export const metadata: Metadata = {
  title: "Assessment — Adaptation Engine",
  description:
    "A 12-question read on how you naturally create value, and what that means as AI reshapes work.",
};

export default function AssessmentPage() {
  return <AssessmentClient />;
}
