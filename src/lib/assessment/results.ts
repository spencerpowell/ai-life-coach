import type { ResultCopy, ValueType } from "./types";

export const results: Record<ValueType, ResultCopy> = {
  structural: {
    type: "structural",
    name: "Structural",
    shortLabel: "You appear to lean Structural — you create value through systems, precision, and clear thinking.",
    howYouCreateValue:
      "Your pattern suggests you build value by making things coherent. You reach for the underlying model, the clean architecture, the logic that holds up under pressure. People around you often experience your work as 'finally, someone who actually thought this through.' Your edge is depth, not speed.",
    aiInterpretation:
      "AI compresses surface-level structural work — boilerplate code, basic analysis, first-draft systems. It does not compress the part of structural work that requires judgment: framing the right problem, deciding what's load-bearing, verifying that an output is actually correct. Your leverage grows when you sit one level above the AI: orchestrating it, checking it, and owning the parts where being wrong is expensive.",
    directions: [
      "Move toward roles where correctness, judgment, and verification are the product — staff/principal engineering, applied research, infrastructure, security, systems design, or technical product work.",
      "Specialize in a domain where AI output is risky without expert review (regulated industries, complex systems, safety-critical work).",
      "Build a reputation as someone who can take AI-generated drafts and turn them into things that actually hold up in production.",
    ],
    nextStep:
      "This week, pick one area where you've been doing structural work by hand and run it through an AI tool deliberately. Notice exactly where it breaks. That gap is your leverage.",
  },
  expressive: {
    type: "expressive",
    name: "Expressive",
    shortLabel: "You appear to lean Expressive — you create value through originality, story, and resonance.",
    howYouCreateValue:
      "Your pattern suggests you build value by making things that move people. You care about voice, mood, and the specific feeling a piece of work leaves behind. The work that feels alive to you has a point of view — yours.",
    aiInterpretation:
      "AI floods the world with average creative output. That actually raises the value of work with a real voice, real taste, and a real perspective behind it. The threat is being lumped in with generic AI content. The opportunity is using AI to dramatically increase your throughput, distribution, and experimentation while keeping you as the curator and author of the result.",
    directions: [
      "Build a body of work with a recognizable voice — writing, design, video, music, brand, product taste — and use AI to compound your output, not replace it.",
      "Move toward roles where taste and editorial judgment are the bottleneck: creative direction, brand, narrative product design, content strategy.",
      "Consider building something of your own — even small — where your voice is the moat.",
    ],
    nextStep:
      "This week, ship one thing publicly that has your voice on it, made faster than you could have made it a year ago. Treat it as a rep, not a launch.",
  },
  relational: {
    type: "relational",
    name: "Relational",
    shortLabel: "You appear to lean Relational — you create value through trust, empathy, and human understanding.",
    howYouCreateValue:
      "Your pattern suggests you build value through people. You read situations, you hold space, you help others move forward. People trust you, and that trust is itself the asset. Work that disconnects you from real humans tends to feel hollow.",
    aiInterpretation:
      "AI is genuinely good at information, drafting, and answering questions. It is not a substitute for trust, accountability, or being known by another human. As more interactions become AI-mediated, the human relationship layer becomes scarcer and more valuable. Your risk is being slotted into roles that are mostly information transfer; your edge is in roles where someone needs a person, not a chatbot.",
    directions: [
      "Move toward roles where the relationship is the product: coaching, advising, sales for high-trust products, leadership, therapy-adjacent work, community building, education.",
      "Use AI as your back office — research, prep, drafting, follow-ups — so you can spend more time in the actual human moments.",
      "Build an audience or community where people specifically want you, not generic content.",
    ],
    nextStep:
      "This week, identify one repetitive non-relational task you do, and offload it to AI so you can spend that hour with a real person who matters to your work.",
  },
  operational: {
    type: "operational",
    name: "Operational",
    shortLabel: "You appear to lean Operational — you create value by making things actually run.",
    howYouCreateValue:
      "Your pattern suggests you build value by turning ideas into things that ship and keep working. You're the reason projects don't quietly die. You see steps where others see vague intentions, and you keep momentum when it would otherwise stall.",
    aiInterpretation:
      "Most teams now have access to powerful AI capability and almost no idea how to integrate it into how they actually work. The bottleneck is no longer 'can AI do this?' — it's 'who is going to wire this into a real workflow that a real team will actually use?' That bottleneck is yours. The risk is staying in roles that are pure execution of legacy processes; the opportunity is becoming the person who turns AI capability into operating leverage.",
    directions: [
      "Move toward AI-implementation roles: AI ops, automation engineering, RevOps with AI tooling, internal tools, applied AI product work.",
      "Inside your current role, become the person who quietly builds AI-powered workflows that other people then depend on.",
      "Consider freelance or consulting work helping small teams adopt AI tools — there is enormous unmet demand here.",
    ],
    nextStep:
      "This week, take one weekly process you own and rebuild it with AI in the loop. Document what you changed. That document is the start of a real skillset.",
  },
  strategic: {
    type: "strategic",
    name: "Strategic",
    shortLabel: "You appear to lean Strategic — you create value through judgment, framing, and good decisions.",
    howYouCreateValue:
      "Your pattern suggests you build value by deciding what's worth doing and what isn't. You see the bigger picture, you weigh tradeoffs, and you tend to ask the questions that quietly redirect a project toward the thing that actually matters. Your output is often invisible: the meeting that ended in the right call.",
    aiInterpretation:
      "AI is excellent at generating options, summaries, and analysis — and surprisingly weak at deciding what actually matters in a specific situation with specific stakes. As the cost of producing options drops to nearly zero, the ability to choose well becomes the scarce resource. That's your lane. The risk is staying in 'analyst' roles whose output AI now produces faster; the opportunity is moving toward decision authority.",
    directions: [
      "Move toward roles where judgment is the product: product leadership, founder/operator, investing, executive strategy, policy work, senior advisory roles.",
      "Use AI heavily for research and scenario generation, then own the decision and the narrative behind it.",
      "Build a track record of calls — even small ones, written down — so your judgment becomes legible to others.",
    ],
    nextStep:
      "This week, write a one-page memo on a real decision you're facing — your options, your call, your reasoning. Use AI to stress-test it. Save it. Do this every week.",
  },
};
