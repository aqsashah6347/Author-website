"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Articles from "@/components/Articles";
import Footer from "@/components/Footer";
import NavbarSkeleton from "@/components/skeletons/NavbarSkeleton";
import ArticlesSkeleton from "@/components/skeletons/ArticlesSkeleton";
import FooterSkeleton from "@/components/skeletons/FooterSkeleton";

const MIN_SKELETON_MS = 500;

export default function BlogIndexPage() {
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
        <ArticlesSkeleton />
        <FooterSkeleton />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="animate-contentFade pt-16">
        <Articles />
        <Footer />
      </main>
    </>
  );
}