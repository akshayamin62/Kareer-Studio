import {
  buildServiceMetadata,
  getServicePage,
  ServicePageView,
} from "@/lib/service-page";

const slug = "stream-selection-test";

export const metadata = buildServiceMetadata(getServicePage(slug));

export default function Page() {
  return <ServicePageView slug={slug} />;
}