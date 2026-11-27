"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SERVICE_CATEGORIES } from "@/lib/services-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isServicesActive = pathname.startsWith("/services");

  return (
    <header
      ref={megaMenuRef}
      onMouseLeave={() => setServicesOpen(false)}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || servicesOpen || mobileMenuOpen
          ? "bg-[#09090b]/96 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-gradient-to-b from-[#09090b]/90 via-[#09090b]/45 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Official QYNT Creatives Logo */}
        <Link
          href="/"
          onClick={() => {
            setServicesOpen(false);
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center shrink-0 hover:opacity-95 transition-opacity"
          aria-label="QYNT Creatives Home"
        >
          <BrandLogo size="md" priority />
        </Link>

        {/* Zone 2: Clean Single-Line Primary Navigation + Services Mega Menu */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            onMouseEnter={() => setServicesOpen(false)}
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              pathname === "/" ? "text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Home
            <span
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e61e32] transition-transform duration-200 origin-left ${
                pathname === "/" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </Link>

          <button
            type="button"
            onMouseEnter={() => setServicesOpen(true)}
            onClick={() => setServicesOpen((prev) => !prev)}
            aria-expanded={servicesOpen}
            aria-haspopup="true"
            className={`relative py-1 inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isServicesActive || servicesOpen
                ? "text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                servicesOpen ? "rotate-180 text-[#e61e32]" : ""
              }`}
            />
            <span
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e61e32] transition-transform duration-200 origin-left ${
                isServicesActive || servicesOpen ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>

          <Link
            href="/films"
            onMouseEnter={() => setServicesOpen(false)}
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              pathname === "/films" ? "text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Films
            <span
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e61e32] transition-transform duration-200 origin-left ${
                pathname === "/films" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </Link>

          <Link
            href="/social"
            onMouseEnter={() => setServicesOpen(false)}
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              pathname === "/social" ? "text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Social
            <span
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e61e32] transition-transform duration-200 origin-left ${
                pathname === "/social" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </Link>

          <Link
            href="/locations/noida"
            onMouseEnter={() => setServicesOpen(false)}
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              pathname.startsWith("/locations")
                ? "text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            NCR Hubs
            <span
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e61e32] transition-transform duration-200 origin-left ${
                pathname.startsWith("/locations") ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/#contact"
            onClick={() => setServicesOpen(false)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#e61e32] hover:bg-[#ff2e43] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile / Tablet Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Services Mega Menu */}
      {servicesOpen && (
        <div
          role="region"
          aria-label="Services Mega Menu"
          className="hidden lg:block border-t border-white/[0.08] bg-[#0b0b0e] shadow-2xl"
        >
          <div className="max-w-[1360px] mx-auto px-10 py-8">
            <div className="grid grid-cols-4 gap-x-8 gap-y-7">
              {SERVICE_CATEGORIES.map((category) => (
                <div key={category.slug} className="space-y-2.5">
                  <Link
                    href={`/services/${category.slug}`}
                    onClick={() => setServicesOpen(false)}
                    className="group flex items-start justify-between gap-2 pb-2 border-b border-white/[0.08]"
                  >
                    <span className="font-display text-sm font-bold text-white group-hover:text-[#e61e32] transition-colors leading-snug">
                      {category.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#e61e32] shrink-0 mt-0.5 transition-colors" />
                  </Link>

                  <ul className="space-y-1.5">
                    {category.subServices.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={`/services/${category.slug}#${sub.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="block text-xs text-zinc-400 hover:text-white transition-colors py-0.5 leading-snug"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Mega Menu Action Bar */}
            <div className="mt-7 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-6">
              <div className="flex items-center gap-6 text-xs text-zinc-400">
                <Link
                  href="/services"
                  onClick={() => setServicesOpen(false)}
                  className="font-semibold text-white hover:text-[#e61e32] inline-flex items-center gap-1 transition-colors"
                >
                  <span>View All 8 Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                </Link>
                <span className="text-zinc-700" aria-hidden="true">·</span>
                <span>Noida HQ · Delhi · Gurugram · Greater Noida</span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/#contact"
                  onClick={() => setServicesOpen(false)}
                  className="px-4 py-2 rounded-lg border border-white/15 hover:border-white/35 text-xs font-medium text-white transition-colors whitespace-nowrap"
                >
                  Get a Quote
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setServicesOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-xs font-semibold text-white transition-colors whitespace-nowrap"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#09090b] border-b border-white/[0.08] max-h-[82vh] overflow-y-auto px-6 py-5">
          <nav aria-label="Mobile Primary" className="flex flex-col">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 text-base font-medium border-b border-white/[0.06] ${
                pathname === "/" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Home
            </Link>

            {/* Expandable Services Accordion on Mobile */}
            <div className="border-b border-white/[0.06]">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="w-full py-3 flex items-center justify-between text-base font-medium text-white"
              >
                <span>Services (8 Practices)</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform ${
                    mobileServicesOpen ? "rotate-180 text-[#e61e32]" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="pb-4 pl-2 space-y-5">
                  <Link
                    href="/services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e61e32]"
                  >
                    <span>All Services Overview</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  {SERVICE_CATEGORIES.map((category) => (
                    <div key={category.slug} className="space-y-1.5">
                      <Link
                        href={`/services/${category.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-sm font-semibold text-white hover:text-[#e61e32]"
                      >
                        {category.name}
                      </Link>
                      <ul className="pl-3 space-y-1 border-l border-white/10">
                        {category.subServices.map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              href={`/services/${category.slug}#${sub.slug}`}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1 text-xs text-zinc-400 hover:text-white"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/films"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 text-base font-medium border-b border-white/[0.06] ${
                pathname === "/films" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Films
            </Link>
            <Link
              href="/social"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 text-base font-medium border-b border-white/[0.06] ${
                pathname === "/social" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Social
            </Link>
            <Link
              href="/locations/noida"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 text-base font-medium border-b border-white/[0.06] ${
                pathname.startsWith("/locations")
                  ? "text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Delhi NCR Hubs
            </Link>
            <Link
              href="/press-kit"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 text-base font-medium border-b border-white/[0.06] ${
                pathname === "/press-kit" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Press & Partner Kit
            </Link>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 rounded-lg border border-white/15 text-center text-white text-sm font-medium"
              >
                Get a Quote
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-center text-white text-sm font-semibold"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
