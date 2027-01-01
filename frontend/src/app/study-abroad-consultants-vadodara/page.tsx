import {
  buildServiceMetadata,
  getServicePage,
  ServicePageView,
} from "@/lib/service-page";

const slug = "study-abroad-consultants-vadodara";

export const metadata = buildServiceMetadata(getServicePage(slug));

export default function Page() {
  return <ServicePageView slug={slug} />;
}