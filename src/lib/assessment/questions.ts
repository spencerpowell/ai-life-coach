import type { Question } from "./types";

export const questions: Question[] = [
  {
    id: "q1",
    prompt: "When you start a new project, what pulls your attention first?",
    options: [
      {
        id: "a",
        label: "How the pieces fit together — the underlying structure or system.",
        ocean: { O: 1, C: 2 },
        types: { structural: 3, strategic: 1 },
      },
      {
        id: "b",
        label: "The mood, story, or feeling I want it to leave behind.",
        ocean: { O: 2, N: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "Who it's for and how they'll experience it.",
        ocean: { A: 2, E: 1 },
        types: { relational: 3, expressive: 1 },
      },
      {
        id: "d",
        label: "What needs to happen first, second, third — the steps to actually finish.",
        ocean: { C: 2, O: -1 },
        types: { operational: 3 },
      },
    ],
  },
  {
    id: "q2",
    prompt: "A friend describes a hard decision they're facing. What's your instinct?",
    options: [
      {
        id: "a",
        label: "Map out the options and tradeoffs so the right move becomes obvious.",
        ocean: { O: 2, C: 1 },
        types: { strategic: 3, structural: 1 },
      },
      {
        id: "b",
        label: "Listen carefully and help them feel less alone in it.",
        ocean: { A: 2, E: 1 },
        types: { relational: 3 },
      },
      {
        id: "c",
        label: "Help them break it into a plan they can actually execute.",
        ocean: { C: 2 },
        types: { operational: 3 },
      },
      {
        id: "d",
        label: "Reflect back what I think the situation actually means underneath.",
        ocean: { O: 2, N: 1 },
        types: { expressive: 2, strategic: 2 },
      },
    ],
  },
  {
    id: "q3",
    prompt: "Which kind of work, when you're doing it, makes you lose track of time?",
    options: [
      {
        id: "a",
        label: "Designing a system, model, or piece of craft until it's clean.",
        ocean: { C: 2, O: 1 },
        types: { structural: 3 },
      },
      {
        id: "b",
        label: "Making something that has a voice — writing, designing, performing.",
        ocean: { O: 2, E: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "A real conversation where something shifts for the other person.",
        ocean: { A: 2, E: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Sizing up a situation and deciding where to place the bet.",
        ocean: { O: 2, C: 1 },
        types: { strategic: 3 },
      },
    ],
  },
  {
    id: "q4",
    prompt: "When something you built actually works, what feels best about it?",
    options: [
      {
        id: "a",
        label: "It holds up under pressure. The logic is sound.",
        ocean: { C: 2 },
        types: { structural: 3, operational: 1 },
      },
      {
        id: "b",
        label: "It moved someone — they felt something specific.",
        ocean: { O: 1, E: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "It runs reliably without me having to babysit it.",
        ocean: { C: 2 },
        types: { operational: 3 },
      },
      {
        id: "d",
        label: "It was the right call at the right time.",
        ocean: { O: 1, C: 1 },
        types: { strategic: 3 },
      },
    ],
  },
  {
    id: "q5",
    prompt: "On a team, the role you fall into without trying is usually:",
    options: [
      {
        id: "a",
        label: "The one who designs how the work actually gets done.",
        ocean: { C: 2, O: 1 },
        types: { structural: 2, operational: 2 },
      },
      {
        id: "b",
        label: "The one who shapes what we say, how we say it, how it lands.",
        ocean: { O: 2, E: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "The one people come to when something is off between people.",
        ocean: { A: 2, E: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "The one asking 'are we even working on the right thing?'",
        ocean: { O: 2, A: -1 },
        types: { strategic: 3 },
      },
    ],
  },
  {
    id: "q6",
    prompt: "How do you usually handle a messy, ambiguous situation?",
    options: [
      {
        id: "a",
        label: "Slow down and break it into parts I can reason about.",
        ocean: { C: 2, O: 1 },
        types: { structural: 3 },
      },
      {
        id: "b",
        label: "Sit with it until I find the angle nobody else has seen.",
        ocean: { O: 2, N: 1 },
        types: { expressive: 2, strategic: 2 },
      },
      {
        id: "c",
        label: "Talk it through with the people involved.",
        ocean: { E: 2, A: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Pick a starting point and start moving — clarity comes from doing.",
        ocean: { C: 1, E: 1 },
        types: { operational: 3 },
      },
    ],
  },
  {
    id: "q7",
    prompt: "Which kind of feedback feels most like a compliment to you?",
    options: [
      {
        id: "a",
        label: "'This is so well thought out.'",
        ocean: { C: 2, O: 1 },
        types: { structural: 3 },
      },
      {
        id: "b",
        label: "'This made me feel something I didn't expect.'",
        ocean: { O: 2 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "'I trust you with this.'",
        ocean: { A: 2 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "'You always seem to see the bigger picture.'",
        ocean: { O: 2 },
        types: { strategic: 3 },
      },
    ],
  },
  {
    id: "q8",
    prompt: "When you imagine an ideal week of work, it mostly looks like:",
    options: [
      {
        id: "a",
        label: "Long stretches of deep, focused building or analysis.",
        ocean: { C: 2, E: -1 },
        types: { structural: 3 },
      },
      {
        id: "b",
        label: "Creative time, then sharing what I made and seeing reactions.",
        ocean: { O: 2, E: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "Real conversations with people I'm helping or building with.",
        ocean: { E: 2, A: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Things shipping, problems getting solved, momentum.",
        ocean: { C: 2, E: 1 },
        types: { operational: 3 },
      },
    ],
  },
  {
    id: "q9",
    prompt: "When AI tools do something well, your honest first reaction is usually:",
    options: [
      {
        id: "a",
        label: "Curiosity — I want to understand exactly how and where it breaks.",
        ocean: { O: 2, C: 1 },
        types: { structural: 2, strategic: 2 },
      },
      {
        id: "b",
        label: "Inspiration — I immediately think of what I could now make.",
        ocean: { O: 2, E: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "Caution — I think about who this affects and how.",
        ocean: { A: 2, N: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Practicality — how do I plug this into real workflows?",
        ocean: { C: 2 },
        types: { operational: 3 },
      },
    ],
  },
  {
    id: "q10",
    prompt: "Which of these would frustrate you the most in a job?",
    options: [
      {
        id: "a",
        label: "Being forced to ship something sloppy that I know isn't right.",
        ocean: { C: 2, O: 1 },
        types: { structural: 3 },
      },
      {
        id: "b",
        label: "Having no creative latitude — just executing someone else's vision.",
        ocean: { O: 2 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "Working with people I don't trust or who don't trust each other.",
        ocean: { A: 2, N: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Endless strategy debates while nothing actually moves.",
        ocean: { C: 2, E: 1 },
        types: { operational: 3 },
      },
    ],
  },
  {
    id: "q11",
    prompt: "When you're making a big decision, what do you trust most?",
    options: [
      {
        id: "a",
        label: "A clean breakdown of the facts and constraints.",
        ocean: { C: 2 },
        types: { structural: 2, strategic: 2 },
      },
      {
        id: "b",
        label: "A gut feeling I've learned not to ignore.",
        ocean: { O: 2, N: 1 },
        types: { expressive: 2, strategic: 1 },
      },
      {
        id: "c",
        label: "What the people closest to it are telling me.",
        ocean: { A: 2, E: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Whether I can see a clear path to actually pulling it off.",
        ocean: { C: 2 },
        types: { operational: 3 },
      },
    ],
  },
  {
    id: "q12",
    prompt: "Five years from now, in an AI-shaped world, you most want to be known as:",
    options: [
      {
        id: "a",
        label: "Someone whose judgment and craft are trusted on hard problems.",
        ocean: { C: 2, O: 1 },
        types: { structural: 2, strategic: 2 },
      },
      {
        id: "b",
        label: "Someone whose work has a voice people recognize.",
        ocean: { O: 2, E: 1 },
        types: { expressive: 3 },
      },
      {
        id: "c",
        label: "Someone people want to learn from and work alongside.",
        ocean: { A: 2, E: 1 },
        types: { relational: 3 },
      },
      {
        id: "d",
        label: "Someone who consistently gets important things over the line.",
        ocean: { C: 2 },
        types: { operational: 3 },
      },
    ],
  },
];
