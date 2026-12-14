"use client";

import React, { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/caseStudy";
import { OlehOlehBadge } from "./OlehOlehLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-md shadow-sm border-b border-[#e7dfd3] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Navigasi Studi Kasus"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <OlehOlehBadge className="h-9 w-9 shrink-0" />
          <span
            className={`text-base font-bold tracking-tight transition-colors ${
              scrolled ? "text-[#121c2b]" : "text-white"
            }`}
          >
            Oleh-Oleh Madiun
          </span>
        </a>

        {/* Desktop 5-menu structure matching reference */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  scrolled
                    ? "text-[#18202c] hover:text-[#c97400]"
                    : "text-white/90 hover:text-[#f5c518]"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className={`md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
            scrolled
              ? "text-[#121c2b] hover:bg-[#fdf6e9]"
              : "text-white hover:bg-white/10"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-b border-[#e7dfd3] bg-white/95 backdrop-blur-md px-5 py-4 shadow-md"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-lg px-3 py-3 text-base font-semibold text-[#121c2b] hover:bg-[#fdf6e9] hover:text-[#c97400]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
