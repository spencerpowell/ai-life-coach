import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "For laid-off software engineers — Adaptation Engine",
  description:
    "Decide whether to double down, pivot, or move somewhere your edge actually compounds in the AI era.",
};

export default function Page() {
  return (
    <LandingPage
      eyebrow="For laid-off software engineers"
      hook="Lost your tech job and unsure whether to double down, pivot, or leave software entirely?"
      promise="Find the kind of work where your mind still compounds in the age of AI."
      body={[
        "The layoffs hit a lot of people who, by every conventional measure, were doing the right things. The harder question is what the next chapter looks like — because the answer isn't the same for everyone, and it isn't the same as it was three years ago.",
        "AI is genuinely changing what gets paid for in software. Some kinds of engineering work are getting compressed. Others are getting more valuable. And some of the highest-leverage moves right now aren't even labeled as 'engineering' anymore.",
        "Before you optimize your résumé or grind another interview loop, it's worth getting honest about how you actually create value — and which next move puts you somewhere that bet keeps paying.",
      ]}
      bullets={[
        "A directional read on whether your edge is in deep systems work, judgment-heavy roles, AI implementation, or building something of your own.",
        "An honest interpretation of how AI is likely to threaten or amplify your particular strengths — not generic 'learn AI' advice.",
        "Two or three concrete directions to look into next, and one specific thing to do this week.",
      ]}
    />
  );
}
