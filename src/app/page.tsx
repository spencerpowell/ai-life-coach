import { LinkButton } from "@/components/Button";
import { AudienceCards } from "@/components/AudienceCards";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:py-20">
        <p className="text-sm font-medium uppercase tracking-wider text-neutral-500">
          Adaptation Engine
        </p>

        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight">
          Stop asking what jobs are safe from AI.
        </h1>

        <p className="mt-5 text-xl text-neutral-700 leading-relaxed">
          Find the kind of work where your natural strengths become more valuable because of AI — not less.
        </p>

        <div className="mt-8 space-y-4 text-neutral-800 leading-relaxed">
          <p>
            AI isn&apos;t replacing everyone equally. It compresses some kinds of work and amplifies others. The real question isn&apos;t which jobs are safe — it&apos;s what kind of value your mind is built to create, and how to put yourself somewhere that bet keeps paying.
          </p>
          <p>
            This is a short, personality-informed assessment that gives you a directional read on how you create value, and what that means for where to focus next.
          </p>
        </div>

        <div className="mt-10">
          <LinkButton href="/assessment">Take the free assessment</LinkButton>
          <p className="mt-3 text-sm text-neutral-500">
            12 questions. About 5–8 minutes. No signup required.
          </p>
        </div>

        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-tight">
            Or start from where you are
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Same engine. Different starting point depending on the situation you&apos;re in.
          </p>
          <div className="mt-6">
            <AudienceCards />
          </div>
        </section>

        <p className="mt-16 text-sm text-neutral-500 italic">
          This isn&apos;t a personality quiz. It&apos;s a planning tool for thinking clearly about your work in an AI-shaped market.
        </p>
      </div>
    </main>
  );
}
