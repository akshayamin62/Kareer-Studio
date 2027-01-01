import Link from "next/link";
import { siteHref } from "@/lib/site";

export function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string; external: boolean }[];
}) {
  return (
    <div>
      <p className="footer-simple-heading">{title}</p>
      <ul className="mt-4 space-y-3 text-sm text-navy-800">
        {links.map((link) => {
          const href = siteHref(link.href, link.external);
          const className = "hover:text-brand-blue";

          if (link.external) {
            return (
              <li key={link.label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                  {link.label}
                </a>
              </li>
            );
          }
          return (
            <li key={link.label}>
              <Link href={href} className={className}>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}