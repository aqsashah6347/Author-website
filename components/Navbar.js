"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import AccountMenu from "@/components/AccountMenu";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "Blogs", href: "/blog" },
  { label: "Posters", href: "/posters" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the viewport grows back to desktop size
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "bg-obsidian/70 backdrop-blur-md border-b border-bronze/60 py-4"
          : "bg-transparent border-b border-transparent py-7"
      }`}
    >
      <nav className="w-full flex items-center gap-4 px-4 md:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="order-1 font-serif text-lg md:text-2xl tracking-[0.2em] text-cream flex-shrink-0"
        >
          S.&nbsp;A.&nbsp;SHAH
        </Link>

        {/* Rest of the items: expand to fill remaining space on desktop */}
        <ul className="order-2 hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-[10px] md:text-xs tracking-[0.22em] uppercase text-taupe hover:text-cream transition-colors duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right corner: Shop + Cart, always pinned here */}
        <div className="order-3 ml-auto flex items-center gap-2.5 md:gap-3 flex-shrink-0">
          <Link
            href="/books"
            className="inline-flex items-center justify-center rounded-full bg-cream text-obsidian text-[10px] md:text-xs font-mono tracking-[0.15em] uppercase px-3.5 md:px-5 py-1.5 md:py-2 hover:bg-crimson hover:text-cream transition-colors duration-300"
          >
            Shop
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center justify-center w-8 h-8 text-taupe hover:text-cream transition-colors duration-300"
            aria-label="Open cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l3.6-8H5.4M7 13L5.4 5M7 13l-2 5h13M9 21a1 1 0 100-2 1 1 0 000 2zM18 21a1 1 0 100-2 1 1 0 000 2z"
              />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-crimson text-[9px] text-cream leading-none">
                {itemCount}
              </span>
            )}
          </button>

          <AccountMenu />

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden flex items-center justify-center w-8 h-8 text-cream"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-6 h-6"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown links */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-start gap-1 px-4 pb-5 pt-2 bg-obsidian/95 border-b border-bronze/60">
          {NAV_LINKS.map((link) => (
            <li key={link.label} className="w-full">
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-xs tracking-[0.22em] uppercase text-taupe hover:text-cream transition-colors duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}