"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Posters from "@/components/Posters";
import Footer from "@/components/Footer";
import NavbarSkeleton from "@/components/skeletons/NavbarSkeleton";
import PostersSkeleton from "@/components/skeletons/PostersSkeleton";
import FooterSkeleton from "@/components/skeletons/FooterSkeleton";

const MIN_SKELETON_MS = 500;

export default function PostersPage() {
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
        <PostersSkeleton />
        <FooterSkeleton />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="animate-contentFade pt-20">
        <Posters />
        <Footer />
      </main>
    </>
  );
}