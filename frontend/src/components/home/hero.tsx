import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-brand-blue-light/40">
      <div className="mx-auto grid min-h-[min(88vh,820px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div>
          <p className="section-label">KAREER Studio · Vadodara</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-navy-900 sm:text-5xl lg:text-[3.25rem]">
            Your complete education
            <span className="block text-gradient-accent">
              &amp; career planning partner
            </span>
          </h1>
          <p className="mt-5 text-lg font-medium text-navy-800">
            Education beyond degrees.{" "}
            <span className="text-brand-blue">Careers beyond boundaries.</span>
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-700/90">
            Assessment-based career counselling, personalised education planning
            and career-focused study abroad guidance — so students choose what
            to study, why to study it, and which career to build before choosing
            where to study.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/contact">Book free consultation</ButtonLink>
            <ButtonLink href="#experiences" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-6 -top-6 hidden h-32 w-32 rounded-full bg-brand-blue/10 lg:block" />
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-brand-blue/10" />
          <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5">
            <Image
              src="/images/hero-counselling.jpg"
              alt="Career counsellor guiding a student with education planning"
              width={1600}
              height={900}
              priority
              className="aspect-[16/10] w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <p className="mt-3 text-center text-xs text-navy-700/60 lg:text-left">
            Personalized counselling for students &amp; families in Vadodara
          </p>
        </div>
      </div>
    </section>
  );
}