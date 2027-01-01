import Link from "next/link";
import type { ServicePage } from "@/content/services";
import { ButtonLink } from "@/components/ui/button-link";
import { FaqSection } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { ArrowRight, Check } from "lucide-react";

export function ServicePageLayout({ page }: { page: ServicePage }) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-navy-900/8 bg-cream">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1427504494784-3a9ca7044f45?auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center opacity-[0.12]" />
        <div className="section-pad relative pb-12 pt-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">KAREER Studio</p>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-4 text-lg font-medium text-navy-800">
              {page.subtitle}
            </p>
            {page.intro.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="mt-4 text-sm leading-relaxed text-navy-700/90"
              >
                {p}
              </p>
            ))}
            <div className="mt-8">
              <ButtonLink href={page.ctaHref} variant="primary">
                {page.ctaLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2">
            <p className="section-label">How we help</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-navy-900">
              Structured support for your goals
            </h2>
          </div>
          <ul className="mt-8 space-y-4 lg:col-span-3 lg:mt-0">
            {page.howWeHelp.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-navy-900/10 bg-surface p-4"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-blue/15 text-navy-800">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                <span className="text-sm leading-relaxed text-navy-800 sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.relatedLinks.length > 0 && (
        <section className="border-y border-navy-900/8 bg-surface py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-blue">
              Related services
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {page.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white px-4 py-2 text-sm font-medium text-navy-800 hover:border-brand-blue hover:text-brand-blue-dark"
                >
                  {link.label}
                  <ArrowRight className="size-3.5 opacity-50" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection items={page.faqs} className="bg-white" />

      <CtaBand
        title={page.ctaLabel}
        description="Speak with KAREER Studio in Vadodara. We will help you identify the right next step for your education journey."
        primaryHref={page.ctaHref}
        primaryLabel={page.ctaLabel}
      />
    </>
  );
}