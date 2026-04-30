import Link from "next/link";
import { LinkButton } from "./Button";

export type LandingPageProps = {
  eyebrow: string;
  hook: string;
  promise: string;
  body: string[];
  bullets: string[];
  ctaLabel?: string;
};

export function LandingPage({
  eyebrow,
  hook,
  promise,
  body,
  bullets,
  ctaLabel = "Take the free assessment",
}: LandingPageProps) {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:py-20">
        <Link
          href="/"
          className="text-sm text-neutral-500 hover:text-neutral-900"
        >
          ← Back
        </Link>

        <p className="mt-8 text-sm font-medium uppercase tracking-wider text-neutral-500">
          {eyebrow}
        </p>

        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
          {hook}
        </h1>

        <p className="mt-5 text-lg text-neutral-700 leading-relaxed">
          {promise}
        </p>

        <div className="mt-8 space-y-5 text-neutral-800 leading-relaxed">
          {body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <ul className="mt-8 space-y-3">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-900" />
              <span className="text-neutral-800">{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <LinkButton href="/assessment">{ctaLabel}</LinkButton>
          <p className="mt-3 text-sm text-neutral-500">
            12 questions. About 5–8 minutes. No signup required.
          </p>
        </div>

        <p className="mt-12 text-sm text-neutral-500 italic">
          This isn&apos;t a personality quiz. It&apos;s a way of understanding how you naturally create value — and what that means for where to focus as AI reshapes the job market.
        </p>
      </div>
    </main>
  );
}
