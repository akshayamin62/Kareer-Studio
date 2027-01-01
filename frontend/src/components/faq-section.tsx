import type { FaqItem } from "@/content/services";
import { cn } from "@/lib/cn";

export function FaqSection({
  title = "Frequently asked questions",
  items,
  className,
  id = "faq",
}: {
  title?: string;
  items: FaqItem[];
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("section-pad", className)}>
      <div className="mx-auto max-w-3xl">
        <p className="section-label text-center">FAQ</p>
        <h2 className="mt-3 text-center font-display text-3xl font-semibold text-navy-900">
          {title}
        </h2>
        <dl className="mt-10 divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-cream">
          {items.map((item) => (
            <div key={item.question} className="px-5 py-5 sm:px-8">
              <dt className="text-sm font-semibold text-navy-900">
                {item.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-navy-800/80">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}