import { experiences } from "@/content/home";

export function ExperiencesSection() {
  return (
    <section id="experiences" className="section-pad bg-surface">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="section-label">What we build</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            We build <span className="text-gradient-accent">experiences</span>
          </h2>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {experiences.map((item) => (
            <li
              key={item.number}
              className="group rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm transition-shadow hover:border-brand-blue/30 hover:shadow-md"
            >
              <span className="font-display text-4xl font-semibold text-brand-blue/25 transition-colors group-hover:text-brand-blue">
                {item.number}
              </span>
              <h3 className="mt-4 text-sm font-semibold text-navy-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-700/85">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}