import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation",
  description:
    "Book a free consultation or enquire about assessments with KAREER Studio in Vadodara.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-navy-900/8 bg-cream py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <p className="section-label">Contact</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-navy-900">
            Contact {site.name}
          </h1>
          <p className="mt-4 text-navy-700/90">
            Book a free consultation or enquire about assessments.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Visit us in Vadodara
            </h2>
            <ul className="mt-8 space-y-5 text-sm text-navy-800">
              <li className="flex gap-3">
                <MapPin className="size-5 shrink-0 text-brand-blue" />
                <address className="not-italic">
                  {site.contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex gap-3">
                <Phone className="size-5 shrink-0 text-brand-blue" />
                <span>
                  {site.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block hover:text-brand-blue"
                    >
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="size-5 shrink-0 text-brand-blue" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="hover:text-brand-blue"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="size-5 shrink-0 text-brand-blue" />
                <span>
                  {site.contact.hours.weekdays}
                  <br />
                  {site.contact.hours.sunday}
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-navy-900/10 bg-surface p-6 sm:p-8 lg:col-span-3">
            <h2 className="text-lg font-semibold text-navy-900">
              Send an enquiry
            </h2>
            <p className="mt-1 text-sm text-navy-700/70">
              Consultation bookings and assessment enquiries
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}