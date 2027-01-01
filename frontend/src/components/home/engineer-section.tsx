import Image from "next/image";

export function EngineerSection() {
  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-navy-900/8 shadow-lg shadow-navy-900/5">
            <Image
              src="/images/students-planning.jpg"
              alt="Students discussing education and career options"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
        <div className="order-1 space-y-5 lg:order-2 lg:col-span-7">
          <p className="section-label">Our philosophy</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl">
            We don&apos;t just counsel.
            <span className="block text-brand-blue">We engineer careers.</span>
          </h2>
          <div className="space-y-5 text-sm leading-relaxed text-navy-700/90">
            <p>
              In a competitive world, choosing the right stream, qualification and
              career is a strategy — not a guess. Students who make academic
              decisions in isolation risk qualifications that do not fit their
              strengths or long-term ambitions.
            </p>
            <p>
              KAREER Studio delivers a career-first ecosystem: structured
              assessments, guided exploration, and long-term education planning for
              students and families in Vadodara — with a global perspective when it
              matters.
            </p>
            <p className="border-l-2 border-brand-blue bg-brand-blue-light/40 py-3 pl-4 font-medium text-navy-900">
              Student first. We represent students to universities — not universities
              to students.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}