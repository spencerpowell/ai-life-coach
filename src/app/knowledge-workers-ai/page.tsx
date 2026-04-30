import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "For knowledge workers worried about AI — Adaptation Engine",
  description:
    "Understand where your strengths still compound in the AI era, and where to focus next.",
};

export default function Page() {
  return (
    <LandingPage
      eyebrow="For knowledge workers worried about AI"
      hook="Worried AI is hollowing out your field?"
      promise="Understand where your strengths are still valuable — and where to focus next."
      body={[
        "If most of your work is communicating, analyzing, drafting, organizing, deciding, or coordinating, you've probably noticed something has changed. Tasks that used to take a day take an hour. Some of what you used to be paid for can now be done by a tool you used last week.",
        "That doesn't mean your work is worthless. It means the parts of it that are valuable are shifting — and the people who figure out the new shape of the work first are the ones who come out ahead.",
        "This assessment is a quick way to get honest with yourself about where your real edge is, what AI is likely to compress vs. amplify, and where to point your attention next.",
      ]}
      bullets={[
        "A directional read on whether your edge is structural, expressive, relational, operational, or strategic — and what that means in an AI-shaped market.",
        "A short interpretation of which parts of your work are getting compressed and which are getting more valuable.",
        "Concrete directions to explore, and one practical thing to do this week.",
      ]}
    />
  );
}
