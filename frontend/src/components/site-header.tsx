"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button-link";
import { SiteLogo } from "@/components/site-logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [assessOpen, setAssessOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/8 bg-white/95 shadow-sm shadow-navy-900/5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:py-4">
        <SiteLogo priority />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label} className="group/nav relative">
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-navy-800 transition-colors hover:text-brand-blue"
                >
                  {item.label}
                  <ChevronDown className="size-3.5 opacity-60" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 min-w-[260px] translate-y-2 rounded-xl border border-navy-900/10 bg-white p-2 opacity-0 shadow-xl transition-all group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-lg px-3 py-2.5 text-sm text-navy-800 hover:bg-cream hover:text-brand-blue-dark"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-brand-blue"
                    : "text-navy-800 hover:text-brand-blue",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/contact" variant="primary" className="px-5 py-2.5">
            Book consultation
          </ButtonLink>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-navy-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-navy-900/10 bg-white lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold text-navy-900"
                  onClick={() => setAssessOpen((v) => !v)}
                >
                  {item.label}
                  <ChevronDown
                    className={cn("size-4", assessOpen && "rotate-180")}
                  />
                </button>
                {assessOpen && (
                  <div className="ml-2 space-y-1 border-l border-navy-900/10 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-navy-700"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-navy-800"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
          <ButtonLink href="/contact" className="mt-3 w-full">
            Book consultation
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}