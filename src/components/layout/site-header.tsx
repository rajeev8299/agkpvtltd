"use client";

import * as React from "react";
import { SmoothLink } from "@/components/navigation/smooth-link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  UserCircle2,
  X,
} from "lucide-react";
import { cn, buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SiteHeaderProps {
  whatsappNumber?: string;
  companyName?: string;
  userRole?: "ADMIN" | "CUSTOMER" | null;
}

const ABOUT_DROPDOWN = [
  { label: "Our Story & Leadership", href: "/about" },
  { label: "Bespoke Investment", href: "/investment" },
  { label: "Portfolio Gallery", href: "/portfolio" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights & News", href: "/blog" },
];

const PROJECTS_DROPDOWN = [
  { label: "All Developments", href: "/projects" },
  { label: "Completed Projects", href: "/projects/completed" },
];

export function SiteHeader({
  whatsappNumber,
  companyName = "AGK",
  userRole = null,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuPath, setMobileMenuPath] = React.useState<string | null>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [openMenu, setOpenMenu] = React.useState<"about" | "projects" | null>(null);

  const mobileOpen = mobileMenuPath === pathname;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setOpenMenu(null);
        setMobileMenuPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Hello AGK Advisory Team, I would like to enquire about your real estate developments."
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    if (q) {
      router.push(`/projects?search=${encodeURIComponent(q)}`);
    } else {
      router.push("/projects");
    }
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-line shadow-sm"
            : "bg-black/95 backdrop-blur-md border-white/15"
        )}
      >
        <div className="agk-container flex h-16 sm:h-[72px] lg:h-20 items-center justify-between gap-2 sm:gap-4">
          <SmoothLink
            href="/"
            className={cn(
              "font-sans text-xl sm:text-2xl font-bold tracking-[0.16em] uppercase transition-colors shrink-0",
              scrolled ? "text-black" : "text-white"
            )}
          >
            {companyName}
          </SmoothLink>

          {/* Desktop Navigation — zero duplicate links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center lg:gap-2.5 xl:gap-5 2xl:gap-6 min-w-0"
          >
            <SmoothLink
              href="/"
              className={cn(
                "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap",
                isActive("/")
                  ? scrolled
                    ? "text-black font-semibold underline underline-offset-4"
                    : "text-white font-semibold underline underline-offset-4"
                  : scrolled
                  ? "text-[#333333] hover:text-black"
                  : "text-white/75 hover:text-white"
              )}
            >
              Home
            </SmoothLink>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("about")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <div className="inline-flex items-center gap-0.5">
                <SmoothLink
                  href="/about"
                  className={cn(
                    "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap py-2",
                    isActive("/about") ||
                      isActive("/investment") ||
                      isActive("/sustainability") ||
                      isActive("/portfolio") ||
                      isActive("/blog")
                      ? scrolled
                        ? "text-black font-semibold underline underline-offset-4"
                        : "text-white font-semibold underline underline-offset-4"
                      : scrolled
                      ? "text-[#333333] hover:text-black"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  About Us
                </SmoothLink>
                <button
                  type="button"
                  aria-label="Toggle About Us menu"
                  aria-expanded={openMenu === "about"}
                  onClick={() => setOpenMenu(openMenu === "about" ? null : "about")}
                  className={cn(
                    "p-1 transition-colors cursor-pointer rounded-md",
                    scrolled ? "text-[#333333] hover:text-black" : "text-white/75 hover:text-white"
                  )}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              {openMenu === "about" && (
                <div className="absolute left-0 top-full w-56 rounded-lg border border-line bg-white py-2 shadow-xl">
                  {ABOUT_DROPDOWN.map((item) => (
                    <SmoothLink
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className={cn(
                        "block px-4 py-2.5 text-xs font-medium transition-colors",
                        pathname === item.href
                          ? "bg-cream-200 text-black font-semibold"
                          : "text-[#333333] hover:bg-cream-100 hover:text-black"
                      )}
                    >
                      {item.label}
                    </SmoothLink>
                  ))}
                </div>
              )}
            </div>

            {/* Ongoing Projects with quick status dropdown (no duplicates) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("projects")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <div className="inline-flex items-center gap-0.5">
                <SmoothLink
                  href="/projects/ongoing"
                  className={cn(
                    "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap py-2",
                    isActive("/projects/ongoing") ||
                      isActive("/projects/completed") ||
                      pathname === "/projects"
                      ? scrolled
                        ? "text-black font-semibold underline underline-offset-4"
                        : "text-white font-semibold underline underline-offset-4"
                      : scrolled
                      ? "text-[#333333] hover:text-black"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  Ongoing Projects
                </SmoothLink>
                <button
                  type="button"
                  aria-label="Toggle more project views"
                  aria-expanded={openMenu === "projects"}
                  onClick={() => setOpenMenu(openMenu === "projects" ? null : "projects")}
                  className={cn(
                    "p-1 transition-colors cursor-pointer rounded-md",
                    scrolled ? "text-[#333333] hover:text-black" : "text-white/75 hover:text-white"
                  )}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              {openMenu === "projects" && (
                <div className="absolute left-0 top-full w-52 rounded-lg border border-line bg-white py-2 shadow-xl">
                  {PROJECTS_DROPDOWN.map((item) => (
                    <SmoothLink
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className={cn(
                        "block px-4 py-2.5 text-xs font-medium transition-colors",
                        pathname === item.href
                          ? "bg-cream-200 text-black font-semibold"
                          : "text-[#333333] hover:bg-cream-100 hover:text-black"
                      )}
                    >
                      {item.label}
                    </SmoothLink>
                  ))}
                </div>
              )}
            </div>

            <SmoothLink
              href="/projects/upcoming"
              className={cn(
                "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap",
                isActive("/projects/upcoming")
                  ? scrolled
                    ? "text-black font-semibold underline underline-offset-4"
                    : "text-white font-semibold underline underline-offset-4"
                  : scrolled
                  ? "text-[#333333] hover:text-black"
                  : "text-white/75 hover:text-white"
              )}
            >
              Upcoming Projects
            </SmoothLink>

            <SmoothLink
              href="/projects/residential"
              className={cn(
                "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap",
                isActive("/projects/residential")
                  ? scrolled
                    ? "text-black font-semibold underline underline-offset-4"
                    : "text-white font-semibold underline underline-offset-4"
                  : scrolled
                  ? "text-[#333333] hover:text-black"
                  : "text-white/75 hover:text-white"
              )}
            >
              Residential
            </SmoothLink>

            <SmoothLink
              href="/projects/commercial"
              className={cn(
                "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap",
                isActive("/projects/commercial")
                  ? scrolled
                    ? "text-black font-semibold underline underline-offset-4"
                    : "text-white font-semibold underline underline-offset-4"
                  : scrolled
                  ? "text-[#333333] hover:text-black"
                  : "text-white/75 hover:text-white"
              )}
            >
              Commercial
            </SmoothLink>

            <SmoothLink
              href="/market-growth"
              className={cn(
                "lg:text-[11.5px] xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap",
                isActive("/market-growth")
                  ? scrolled
                    ? "text-black font-semibold underline underline-offset-4"
                    : "text-white font-semibold underline underline-offset-4"
                  : scrolled
                  ? "text-[#333333] hover:text-black"
                  : "text-white/75 hover:text-white"
              )}
            >
              Market Growth
            </SmoothLink>
          </nav>

          {/* Header Utility & Primary CTA (single Contact/Enquire Now CTA) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search developments"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors cursor-pointer",
                scrolled
                  ? "text-black hover:bg-cream-200"
                  : "text-white hover:bg-white/10"
              )}
            >
              <Search className="h-4 w-4" />
            </button>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Enquiry"
                title="Enquire via WhatsApp"
                className={cn(
                  "hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors",
                  scrolled
                    ? "border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
                    : "border-white/30 bg-[#171717] text-white hover:bg-[#262626]"
                )}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">WhatsApp</span>
              </a>
            ) : (
              <SmoothLink
                href="/contact?channel=whatsapp#whatsapp"
                aria-label="WhatsApp Enquiry"
                title="WhatsApp Concierge"
                className={cn(
                  "hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors",
                  scrolled
                    ? "border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
                    : "border-white/30 bg-[#171717] text-white hover:bg-[#262626]"
                )}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">WhatsApp</span>
              </SmoothLink>
            )}

            {userRole === "ADMIN" && (
              <SmoothLink
                href="/admin"
                className={cn(
                  "hidden md:inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors",
                  scrolled
                    ? "border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
                    : "border-white/30 bg-[#171717] text-white hover:bg-[#262626]"
                )}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin
              </SmoothLink>
            )}

            {userRole === "CUSTOMER" && (
              <SmoothLink
                href="/portal"
                className={cn(
                  "hidden md:inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors",
                  scrolled
                    ? "border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
                    : "border-white/30 bg-[#171717] text-white hover:bg-[#262626]"
                )}
              >
                <UserCircle2 className="h-3.5 w-3.5" />
                Portal
              </SmoothLink>
            )}

            <Button
              asChild
              size="sm"
              className={cn(
                "hidden sm:inline-flex h-10 px-4",
                !scrolled && "bg-white text-black border-white hover:bg-[#f1f1f1]"
              )}
            >
              <SmoothLink href="/contact">Contact / Enquire</SmoothLink>
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuPath(mobileOpen ? null : pathname)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={cn(
                "lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors cursor-pointer",
                scrolled ? "text-black hover:bg-cream-200" : "text-white hover:bg-white/10"
              )}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer — each route appears once; CTA only on <sm where header button is hidden */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-line bg-white shadow-lg max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.5rem)] overflow-y-auto">
            <div className="agk-container py-4 flex flex-col space-y-0.5">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Ongoing Projects", href: "/projects/ongoing" },
                { label: "Upcoming Projects", href: "/projects/upcoming" },
                { label: "Completed Projects", href: "/projects/completed" },
                { label: "Residential Properties", href: "/projects/residential" },
                { label: "Commercial Properties", href: "/projects/commercial" },
                { label: "All Projects", href: "/projects" },
                { label: "Market Growth", href: "/market-growth" },
                { label: "Bespoke Investment", href: "/investment" },
                { label: "Portfolio Gallery", href: "/portfolio" },
                { label: "Sustainability", href: "/sustainability" },
                { label: "Insights & News", href: "/blog" },
              ].map((item) => (
                <SmoothLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuPath(null)}
                  className={cn(
                    "border-b border-line min-h-[44px] flex items-center py-2.5 text-sm font-medium transition-colors",
                    isActive(item.href) ? "text-black font-bold" : "text-[#333333]"
                  )}
                >
                  {item.label}
                </SmoothLink>
              ))}
              {userRole === "ADMIN" ? (
                <SmoothLink
                  href="/admin"
                  onClick={() => setMobileMenuPath(null)}
                  className="border-b border-line py-3 text-sm font-semibold text-black"
                >
                  Admin Dashboard
                </SmoothLink>
              ) : userRole === "CUSTOMER" ? (
                <SmoothLink
                  href="/portal"
                  onClick={() => setMobileMenuPath(null)}
                  className="border-b border-line py-3 text-sm font-semibold text-black"
                >
                  Client Portal
                </SmoothLink>
              ) : (
                <SmoothLink
                  href="/login"
                  onClick={() => setMobileMenuPath(null)}
                  className="border-b border-line py-3 text-sm font-medium text-ink-500"
                >
                  Portal Sign In
                </SmoothLink>
              )}
              <div className="pt-4 sm:hidden">
                <Button asChild className="w-full">
                  <SmoothLink href="/contact" onClick={() => setMobileMenuPath(null)}>
                    Contact / Enquire Now
                  </SmoothLink>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Properties"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-lg border border-line bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg font-bold text-black">
                Search AGK Developments
              </h3>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1 text-ink-500 hover:bg-cream-200 hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, category, or city..."
                className="flex-1 h-11 rounded-lg border border-line px-3.5 text-sm text-black focus:border-black focus:outline-none"
              />
              <Button type="submit">Search</Button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-ink-500">
              <span>Quick links:</span>
              <SmoothLink
                href="/projects/ongoing"
                onClick={() => setSearchOpen(false)}
                className="font-medium text-black hover:underline"
              >
                Ongoing
              </SmoothLink>
              <SmoothLink
                href="/projects/residential"
                onClick={() => setSearchOpen(false)}
                className="font-medium text-black hover:underline"
              >
                Residential
              </SmoothLink>
              <SmoothLink
                href="/projects/commercial"
                onClick={() => setSearchOpen(false)}
                className="font-medium text-black hover:underline"
              >
                Commercial
              </SmoothLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
