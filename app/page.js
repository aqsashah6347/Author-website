"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Landing from "@/components/Landing";
import Books from "@/components/Books";
import Articles from "@/components/Articles";
import Posters from "@/components/Posters";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import NavbarSkeleton from "@/components/skeletons/NavbarSkeleton";
import LandingSkeleton from "@/components/skeletons/LandingSkeleton";
import BooksSkeleton from "@/components/skeletons/BooksSkeleton";
import ArticlesSkeleton from "@/components/skeletons/ArticlesSkeleton";
import PostersSkeleton from "@/components/skeletons/PostersSkeleton";
import ReviewsSkeleton from "@/components/skeletons/ReviewsSkeleton";
import FooterSkeleton from "@/components/skeletons/FooterSkeleton";

// keep the skeleton on screen for at least this long so it doesn't just flash
const MIN_SKELETON_MS = 500;

export default function Home() {
  const [ready, setReady] = useState(false);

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
        <LandingSkeleton />
        <BooksSkeleton />
        <ArticlesSkeleton />
        <PostersSkeleton />
        <ReviewsSkeleton />
        <FooterSkeleton />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="animate-contentFade">
        <Landing />
        <Books />
        <Articles />
        <Posters />
        <Reviews />
        <Footer />
      </main>
    </>
  );
}