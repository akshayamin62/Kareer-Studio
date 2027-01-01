import Image from "next/image";

const shots = [
  {
    src: "/images/students-planning.jpg",
    alt: "Students collaborating on academic and career plans",
    title: "Career-first planning",
    caption: "Structured guidance from Class 8 through university.",
  },
  {
    src: "/images/global-graduation.jpg",
    alt: "Graduates celebrating international education milestones",
    title: "Global pathways",
    caption: "Study abroad aligned with long-term career goals.",
  },
];

export function VisualShowcase() {
  return (
    <section className="border-y border-navy-900/8 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="section-label text-center">Who we serve</p>
        <h2 className="mt-3 text-center font-display text-3xl font-semibold text-navy-900">
          Students, parents &amp; ambitious learners
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {shots.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-2xl border border-navy-900/8 bg-surface shadow-sm"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption className="p-6">
                <h3 className="font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm text-navy-700/85">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}