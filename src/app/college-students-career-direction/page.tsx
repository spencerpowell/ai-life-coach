import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "For college students choosing a direction — Adaptation Engine",
  description:
    "Find a path based on how you naturally create value, not just on what sounds defensible right now.",
};

export default function Page() {
  return (
    <LandingPage
      eyebrow="For college students choosing a direction"
      hook="Choosing a direction while AI changes everything?"
      promise="Find a path based on how you naturally create value, not just what sounds safe."
      body={[
        "Most of the advice you're getting is some version of 'pick something AI can't do' or 'just learn to use AI.' Both are too vague to actually help. The honest truth is that nobody knows exactly which jobs will exist in eight years, and pretending otherwise is what gets people stuck in fields they don't actually fit.",
        "A better starting point is your own pattern: what kind of problems pull your attention, how you naturally create value, what kind of work you'd still want to do even if it weren't 'the safe move.' That's the part AI doesn't change — and it's the part that determines whether your career compounds or just survives.",
        "This is a short read that gives you a directional frame for thinking about it. Treat it as a useful conversation with yourself, not a verdict on what to major in.",
      ]}
      bullets={[
        "Get a directional read on whether your edge is structural, expressive, relational, operational, or strategic.",
        "See an honest interpretation of how AI is likely to affect that kind of work over the next few years.",
        "Walk away with two or three real directions to look into and one specific thing to try this week.",
      ]}
    />
  );
}
