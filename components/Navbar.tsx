"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import { FIRM, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="bg-primary-dark text-white text-xs py-1.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <span className="hidden sm:inline">{FIRM.address.full}</span>
          <a
            href={FIRM.formCrs}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:underline ml-auto"
          >
            View Blossom Wealth Management Form CRS
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex flex-col">
            <span className="font-display text-xl md:text-2xl text-charcoal">
              Blossom
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-primary">
              Wealth Management
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              "children" in link && link.children ? (
                <li
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 text-sm text-charcoal hover:text-primary transition-colors"
                  >
                    {link.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {openDropdown === link.label && (
                    <ul className="absolute top-full left-0 bg-white shadow-lg border border-gray-100 min-w-[200px] py-2">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block px-4 py-2 text-sm text-charcoal hover:text-primary hover:bg-light-gray transition-colors"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm text-charcoal hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
            <li>
              <Link
                href="/contact"
                className="ml-2 bg-primary hover:bg-primary-dark text-white text-sm uppercase tracking-wider px-5 py-2.5 transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <button
            type="button"
            className="lg:hidden p-2 text-charcoal"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100">
            {NAV_LINKS.map((link) =>
              "children" in link && link.children ? (
                <div key={link.label} className="py-2">
                  <p className="px-3 py-1 text-xs uppercase tracking-wider text-primary font-semibold">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-6 py-2 text-sm text-charcoal hover:text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-sm text-charcoal hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/contact"
              className="block mx-3 mt-2 bg-primary text-white text-center text-sm uppercase tracking-wider px-5 py-2.5"
              onClick={() => setMobileOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
