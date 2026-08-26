"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "Blogs", href: "/blog" },
  { label: "Posters", href: "/posters" },
  { label: "Reviews", href: "/reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { itemCount, openCart } = useCart();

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
        <Link
          href="/"
          className="font-serif text-lg md:text-2xl tracking-[0.2em] text-cream"
        >
          S.&nbsp;A.&nbsp;SHAH
        </Link>

        {/* Links */}
        <ul className="flex items-center gap-3 md:gap-5">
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
          <li>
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
          </li>
        </ul>
      </nav>
    </header>
  );
}