import {
  buildServiceMetadata,
  getServicePage,
  ServicePageView,
} from "@/lib/service-page";

const slug = "ivy-league-admission-consulting";

export const metadata = buildServiceMetadata(getServicePage(slug));

export default function Page() {
  return <ServicePageView slug={slug} />;
}