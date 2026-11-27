"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Studio", href: "/" },
  { name: "Films", href: "/films" },
  { name: "Social", href: "/social" },
  { name: "Engineering", href: "/dev" },
  { name: "NCR Hubs", href: "/locations/noida" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/locations")) return pathname.startsWith("/locations");
    return pathname === href;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#09090b]/92 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-gradient-to-b from-[#09090b]/90 via-[#09090b]/45 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          aria-label="QYNT Creatives Home"
        >
          QYNT <span className="text-[#e61e32]">Creatives</span>
        </Link>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e61e32] transition-transform duration-200 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#e61e32] hover:bg-[#ff2e43] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#09090b] border-b border-white/[0.08] px-6 py-5">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 text-base font-medium border-b border-white/[0.06] transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/press-kit"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 text-base font-medium border-b border-white/[0.06] transition-colors ${
                pathname === "/press-kit" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Press & Partner Kit
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
