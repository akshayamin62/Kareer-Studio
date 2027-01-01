import type { Metadata } from "next";
import { servicePages, type ServicePage } from "@/content/services";
import { ServicePageLayout } from "@/components/service-page-layout";

export function getServicePage(slug: keyof typeof servicePages) {
  return servicePages[slug];
}

export function buildServiceMetadata(page: ServicePage): Metadata {
  return {
    title: page.seo.title.replace(" | KAREER Studio", ""),
    description: page.seo.description,
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
    },
  };
}

export function ServicePageView({ slug }: { slug: keyof typeof servicePages }) {
  const page = getServicePage(slug);
  return <ServicePageLayout page={page} />;
}