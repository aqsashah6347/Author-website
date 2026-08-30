"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import GetInTouch from "@/components/GetInTouch";
import Footer from "@/components/Footer";
import NavbarSkeleton from "@/components/skeletons/NavbarSkeleton";
import GetInTouchSkeleton from "@/components/skeletons/GetInTouchSkeleton";
import FooterSkeleton from "@/components/skeletons/FooterSkeleton";

const MIN_SKELETON_MS = 500;

export default function ContactPage() {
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
        <GetInTouchSkeleton />
        <FooterSkeleton />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="animate-contentFade">
        <GetInTouch />
        <Footer />
      </main>
    </>
  );
}