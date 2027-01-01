import type { Metadata } from "next";
import { homeFaqs, whyChoose } from "@/content/services";
import { FaqSection } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { HomeHero } from "@/components/home/hero";
import { EngineerSection } from "@/components/home/engineer-section";
import { ExperiencesSection } from "@/components/home/experiences";
import { ImpactStats } from "@/components/home/impact-stats";
import { ServicePillars } from "@/components/home/service-pillars";
import { VisualShowcase } from "@/components/home/visual-showcase";

export const metadata: Metadata = {
  title: "Education Consultants in Vadodara | KAREER Studio",
  description:
    "Discover personalised education and career planning, stream selection, study abroad guidance, Ivy League admissions and student assessments in Vadodara.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <EngineerSection />
      <VisualShowcase />
      <ExperiencesSection />
      <ImpactStats />
      <ServicePillars />

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl">
          <p className="section-label text-center">Why families choose us</p>
          <h2 className="mt-3 text-center font-display text-3xl font-semibold text-navy-900">
            Career-first education planning
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-navy-900/10 bg-surface p-6"
              >
                <h3 className="font-semibold text-navy-800">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/85">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold text-navy-900">
            Admission is a milestone. Employability is the goal.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-navy-800/85">
            A degree may qualify you for an opportunity. Knowledge, skills,
            adaptability and professional competence help you make the most of
            it. Our purpose is not simply to help students graduate — it is to
            help them become capable, confident and globally prepared
            individuals.
          </p>
        </div>
      </section>

      <FaqSection items={homeFaqs} className="bg-white" />

      <CtaBand
        title="Take the first step towards a career that fits you"
        description="Whether you are choosing a stream after Class 10, planning study abroad or preparing for a highly selective university, book a free consultation in Vadodara."
      />
    </>
  );
}