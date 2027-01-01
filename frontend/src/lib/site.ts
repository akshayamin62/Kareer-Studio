export const site = {
  copyrightYear: 2026,
  name: "KAREER Studio",
  tagline: "Global Education. Employable Careers.",
  footerTagline:
    "From academic ambitions to career aspirations, we stand as your dedicated partners, providing expert counsel and unwavering personalized support.",
  location: "Vadodara, Gujarat",
  description:
    "Education and career consulting in Vadodara — assessment-based counselling, study abroad planning, and Ivy League admissions guidance.",
  contact: {
    address: [
      "413, Rajshree Center,",
      "Near Kalaghoda, Sayajigunj,",
      "Vadodara-390020, GJ, IN",
    ],
    phones: ["+91 265 31 38 392", "+91 810 42 15 365"],
    email: "hello@kareerstudio.com",
    hours: {
      weekdays: "Mon - Sat: 10:00 - 19:30",
      sunday: "Sun: On Request",
    },
  },
  externalBase: "https://www.kareerstudio.com",
  poweredBy: {
    label: "ADMITra",
    href: "https://admitra.io",
  },
} as const;

export const footerSocialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/mykareerstudio/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mykareerstudio/",
  },
  {
    label: "X",
    href: "https://twitter.com/mykareerstudio",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mykareerstudio",
  },
] as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Career Planning",
    href: "/career-counselling-vadodara",
  },
  {
    label: "Study Abroad",
    href: "/study-abroad-consultants-vadodara",
  },
  {
    label: "Ivy League Admissions",
    href: "/ivy-league-admission-consulting",
  },
  {
    label: "Assessments",
    href: "#",
    children: [
      { label: "Stream Selection Test", href: "/stream-selection-test" },
      {
        label: "Study Abroad Readiness Test",
        href: "/study-abroad-readiness-test",
      },
      { label: "Adversity Quotient Test", href: "/adversity-quotient-test" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Simple footer column links (ADMITra-style layout). */
export const footerQuickLinks = [
  { label: "Home", href: "/", external: false },
  { label: "About", href: "/about", external: false },
  { label: "Partner With Us", href: "https://admitra.io", external: true },
] as const;

export const footerServices = [
  {
    label: "Career Planning",
    href: "/career-counselling-vadodara",
    external: false,
  },
  {
    label: "Psychometric Assessments",
    href: "/stream-selection-test",
    external: false,
  },
  {
    label: "Scholastic Coaching",
    href: "/scholastic-n-language-coaching.html",
    external: true,
  },
  {
    label: "Study Abroad",
    href: "/study-abroad-consultants-vadodara",
    external: false,
  },
  {
    label: "Ivy League Coaching",
    href: "/ivy-league-admission-consulting",
    external: false,
  },
] as const;

export const footerLegalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy.html", external: true },
  { label: "Disclaimer", href: "/disclaimer.html", external: true },
  { label: "Terms & Conditions", href: "/terms-n-conditions.html", external: true },
  { label: "Sitemap", href: "/sitemap.xml", external: false },
] as const;

export const footerImportantLinks = [
  { label: "Privacy Policy", href: "/privacy-policy.html", external: true },
  {
    label: "Terms & Conditions",
    href: "/terms-n-conditions.html",
    external: true,
  },
  { label: "Disclaimer", href: "/disclaimer.html", external: true },
  { label: "Refund Policy", href: "/refund-policy.html", external: true },
  { label: "Affiliations", href: "/affiliations.html", external: true },
  { label: "FAQs", href: "/#faq", external: false },
] as const;

export function siteHref(path: string, external: boolean) {
  if (!external) return path;
  if (path.startsWith("http")) return path;
  return `${site.externalBase}${path}`;
}

export const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";