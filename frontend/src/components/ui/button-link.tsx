import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-blue text-white shadow-md shadow-brand-blue/25 hover:bg-brand-blue-dark focus-visible:ring-brand-blue",
  secondary:
    "border border-navy-900/15 bg-white text-navy-900 hover:border-brand-blue/40 hover:bg-brand-blue-light focus-visible:ring-brand-blue",
  ghost:
    "text-brand-blue hover:text-brand-blue-dark focus-visible:ring-brand-blue",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant | "brand" | "gold";
  className?: string;
}) {
  const resolved: Variant =
    variant === "brand" || variant === "gold" ? "primary" : variant;
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
        variants[resolved],
        className,
      )}
    >
      {children}
    </Link>
  );
}