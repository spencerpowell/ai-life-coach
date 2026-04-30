import Link from "next/link";

type Card = {
  href: string;
  title: string;
  blurb: string;
};

const cards: Card[] = [
  {
    href: "/laid-off-software-engineers",
    title: "For laid-off software engineers",
    blurb:
      "Decide whether to double down on engineering, pivot, or use this moment to move somewhere your edge actually compounds.",
  },
  {
    href: "/knowledge-workers-ai",
    title: "For knowledge workers worried about AI",
    blurb:
      "Understand which parts of your work are getting compressed and where your strengths still hold real leverage.",
  },
  {
    href: "/parents-ai-career-future",
    title: "For parents thinking about their kids' future",
    blurb:
      "Move past 'what jobs are safe' and toward more durable ways your child can build a working life.",
  },
  {
    href: "/college-students-career-direction",
    title: "For college students choosing a direction",
    blurb:
      "Find a path based on how you naturally create value, not just on what sounds defensible right now.",
  },
];

export function AudienceCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className="block rounded-xl border border-neutral-200 p-5 hover:border-neutral-900 transition-colors"
        >
          <h3 className="text-lg font-medium text-neutral-900 mb-1">
            {c.title}
          </h3>
          <p className="text-sm text-neutral-600">{c.blurb}</p>
        </Link>
      ))}
    </div>
  );
}
