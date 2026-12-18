"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "talentfit", label: "TalentFit AI" },
  { id: "projects", label: "Lab" },
  { id: "ai-lab", label: "AI Journey" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(["hero", ...NAV_ITEMS.map((item) => item.id)]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 md:px-5 ${
          scrolled
            ? "border border-[#f2ede4]/12 bg-[#1c1a17]/86 shadow-[0_12px_38px_-22px_rgba(0,0,0,0.65)] backdrop-blur-md"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a
          href="#hero"
          className="font-display-editorial flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-ink transition-opacity hover:opacity-85"
          aria-label="Sreeram S — Home"
        >
          <img
            src="/favicon.svg"
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="h-7 w-7 rounded-lg ring-1 ring-[#f2ede4]/15"
          />
          <span>{PROFILE.fullName}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 -z-10 rounded-full bg-[#f2ede4]/[0.09]"
                    aria-hidden="true"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full border border-[#f2ede4]/18 bg-[#f2ede4]/[0.04] px-4 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent sm:inline-flex"
          >
            Get in Touch
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f2ede4]/16 bg-[#f2ede4]/[0.04] text-ink lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#f2ede4]/12 bg-[#201e1b]/97 p-4 shadow-2xl backdrop-blur-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#f2ede4]/[0.08] text-ink"
                      : "text-ink-secondary hover:bg-[#f2ede4]/[0.04] hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
