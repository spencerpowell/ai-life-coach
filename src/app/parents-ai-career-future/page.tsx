import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "For parents thinking about their child's future — Adaptation Engine",
  description:
    "Help your child think beyond 'safe jobs' and toward durable ways of creating value in an AI-shaped world.",
};

export default function Page() {
  return (
    <LandingPage
      eyebrow="For parents thinking about their child's future"
      hook="Worried about what your child should learn in an AI-shaped world?"
      promise="Help them think beyond 'safe jobs' and toward durable ways of creating value."
      body={[
        "The advice that worked when you were starting out — pick a stable field, climb the ladder, get the credentials — was already getting weaker before AI. Now it's much weaker. The instinct to recommend a 'safe' career is understandable, but most of the categories that felt safe ten years ago aren't, and the ones that feel safe today probably won't be in another ten.",
        "A more durable question is: what kind of work compounds for the specific kid you actually have? Some minds are built to design systems. Some are built to move people. Some are built to make decisions. Each of those tracks has a very different relationship with AI.",
        "This is a short read that helps frame that conversation — for them, or for both of you. It's a planning tool, not a verdict.",
      ]}
      bullets={[
        "Take it for yourself first to see how the framing works — or have your child take it directly.",
        "Get a clear interpretation of how AI tends to threaten vs. amplify each kind of strength.",
        "Use the result as a starting point for a real conversation about direction, not a list of 'safe majors.'",
      ]}
    />
  );
}
