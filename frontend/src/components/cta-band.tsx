import { ButtonLink } from "@/components/ui/button-link";

export function CtaBand({
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Book a Free Consultation",
}: {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="section-pad bg-white pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-brand-blue/25 bg-cream px-6 py-14 text-center shadow-sm sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(43,111,212,0.08),transparent_65%)]" />
        <h2 className="relative font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-navy-700/90 sm:text-base">
          {description}
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={primaryHref} variant="primary">
            {primaryLabel}
          </ButtonLink>
          <ButtonLink
            href="/career-counselling-vadodara"
            variant="secondary"
           
          >
            View services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}