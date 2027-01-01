import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { whyChoose } from "@/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About KAREER Studio",
  description:
    "Learn about KAREER Studio — assessment-based education and career consulting in Vadodara.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-navy-900/8 bg-cream py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <p className="section-label">About us</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-navy-900">
            {site.name}
          </h1>
          <p className="mt-4 text-lg text-navy-800">{site.tagline}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">
              Student first, career focused
            </h2>
            <p className="mt-4 leading-relaxed text-navy-700/90">
              {site.name} is an education and career consulting organisation
              based in {site.location}. We help students and families make
              connected decisions about streams, qualifications, careers and
              international education when it fits.
            </p>
            <p className="mt-4 leading-relaxed text-navy-700/90">
              We represent students to universities, not universities to
              students.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-blue/30 bg-cream p-8">
            <p className="text-sm uppercase tracking-widest text-brand-blue">
              Our approach
            </p>
            <p className="mt-4 font-display text-xl text-navy-900">
              Potential → Career → Qualification → Country → University
            </p>
            <ButtonLink href="/contact" variant="primary" className="mt-8">
              Book a consultation
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-semibold text-navy-900">
            What guides our work
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-navy-900/10 bg-white p-6"
              >
                <h3 className="font-semibold text-navy-800">{item.title}</h3>
                <p className="mt-2 text-sm text-navy-700/85">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}