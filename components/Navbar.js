"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Books", href: "#books" },
  { label: "Articles", href: "#articles" },
  { label: "Posters", href: "#posters" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "bg-obsidian/70 backdrop-blur-md border-b border-bronze/60 py-4"
          : "bg-transparent border-b border-transparent py-7"
      }`}
    >
      <nav className="w-full flex items-center justify-between px-4 md:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="font-serif text-lg md:text-2xl tracking-[0.2em] text-cream"
        >
          S.&nbsp;A.&nbsp;SHAH
        </a>

        {/* Links */}
        <ul className="flex items-center gap-3 md:gap-5">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[10px] md:text-xs tracking-[0.22em] uppercase text-taupe hover:text-cream transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}