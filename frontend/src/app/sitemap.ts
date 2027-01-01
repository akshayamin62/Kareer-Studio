import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const paths = [
  "",
  "/career-counselling-vadodara",
  "/study-abroad-consultants-vadodara",
  "/ivy-league-admission-consulting",
  "/stream-selection-test",
  "/study-abroad-readiness-test",
  "/adversity-quotient-test",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: "2026-01-01",
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}