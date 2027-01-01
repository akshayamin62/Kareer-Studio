import { impactStats } from "@/content/home";

export function ImpactStats() {
  return (
    <section className="border-y border-navy-900/8 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {impactStats.map((stat) => (
            <li key={stat.label} className="text-center md:text-left">
              <p className="font-display text-5xl font-semibold text-brand-blue sm:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-navy-900">
                {stat.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy-700/85">
                {stat.detail}
              </p>
            </li>
          ))}
        </ul>
        <blockquote className="mx-auto mt-16 max-w-3xl border-t border-navy-900/10 pt-12 text-center font-display text-xl italic text-navy-800 sm:text-2xl">
          &ldquo;Every informed choice represents a life shaped differently —
          because someone had the right guidance.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}