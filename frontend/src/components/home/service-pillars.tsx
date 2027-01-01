import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicePillars } from "@/content/home";
import { homeSpecialisations } from "@/content/services";

export function ServicePillars() {
  return (
  <>
      <section id="services" className="section-pad bg-white">
        <div className="mx-auto max-w-7xl text-center">
          <p className="section-label">Three pathways</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            One purpose: careers that fit the student
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-navy-800/80">
            Potential → Career → Qualification → Country → University
          </p>
        </div>
        <ul className="mx-auto mt-14 grid max-w-7xl gap-8 lg:grid-cols-3">
          {servicePillars.map((pillar) => (
            <li
              key={pillar.href}
              className="flex flex-col rounded-2xl border border-navy-900/10 bg-white p-8 shadow-xl shadow-navy-900/5"
            >
              <h3 className="font-display text-xl font-semibold text-navy-900">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-brand-blue">
                {pillar.subtitle}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {pillar.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-2 text-sm text-navy-800/85 before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand-blue"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href={pillar.href}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-navy-900 hover:text-brand-blue"
              >
                {pillar.cta}
                <ArrowRight className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad border-t border-navy-900/10 bg-white">
        <div className="mx-auto max-w-7xl">
          <p className="section-label">Full service detail</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900">
            Four specialisations. Six core services.
          </h2>
          <div className="mt-12 space-y-8">
            {homeSpecialisations.map((spec) => (
              <article
                key={spec.number}
                className="grid gap-6 border-b border-navy-900/10 pb-8 last:border-0 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <span className="font-display text-3xl text-brand-blue/40">
                    {spec.number}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-navy-900">
                    {spec.title}
                  </h3>
                  <p className="mt-1 text-sm text-navy-800">{spec.tagline}</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="text-sm leading-relaxed text-navy-800/85">
                    {spec.description}
                  </p>
                  {"assessments" in spec && spec.assessments && (
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {spec.assessments.map((a) => (
                        <Link
                          key={a.href}
                          href={a.href}
                          className="rounded-xl bg-cream p-4 text-sm hover:ring-2 hover:ring-brand-blue/30"
                        >
                          <span className="font-semibold text-navy-900">
                            {a.title}
                          </span>
                          <p className="mt-1 line-clamp-3 text-sm text-navy-800/70">
                            {a.text}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                  {"href" in spec && (
                    <Link
                      href={spec.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:text-brand-blue"
                    >
                      {spec.cta}
                      <ArrowRight className="size-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}