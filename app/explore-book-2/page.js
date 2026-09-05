"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NavbarSkeleton from "@/components/skeletons/NavbarSkeleton";
import ReviewsSkeleton from "@/components/skeletons/ReviewsSkeleton";
import FooterSkeleton from "@/components/skeletons/FooterSkeleton";
import { fetchBooks } from "@/lib/apiClient";

const MIN_SKELETON_MS = 500;

export default function ExploreBookTwoPage() {
  const [ready, setReady] = useState(false);
  const [books, setBooks] = useState([]);
  const book = books[1];

  useEffect(() => {
    let cancelled = false;
    fetchBooks()
      .then((data) => {
        if (!cancelled) setBooks(data);
      })
      .catch(() => {
        // Non-critical for this placeholder page; falls back to the
        // "From the Library" / "This Book" defaults below.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const start = Date.now();

    const reveal = () => {
      const elapsed = Date.now() - start;
      const wait = Math.max(MIN_SKELETON_MS - elapsed, 0);
      window.setTimeout(() => {
        if (!cancelled) setReady(true);
      }, wait);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(reveal).catch(reveal);
    } else {
      reveal();
    }

    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return (
      <main>
        <NavbarSkeleton />
        <ReviewsSkeleton />
        <FooterSkeleton />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="animate-contentFade">
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-5">
            {book?.genre ?? "From the Library"}
          </span>
          <h1 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
            {book?.title ?? "This Book"}
          </h1>
          <span className="text-5xl mt-8 mb-2">🐱</span>
          <p className="text-sm text-taupe">Coming Soon</p>
        </section>
        <Footer />
      </main>
    </>
  );
}