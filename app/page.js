"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Landing from "@/components/Landing";
import FeaturedBooks from "@/components/FeaturedBooks";
import FeaturedBlogs from "@/components/FeaturedBlogs";
import FeaturedPosters from "@/components/FeaturedPosters";
import FeaturedReviews from "@/components/FeaturedReviews";
import Footer from "@/components/Footer";
import NavbarSkeleton from "@/components/skeletons/NavbarSkeleton";
import LandingSkeleton from "@/components/skeletons/LandingSkeleton";
import FeaturedBooksSkeleton from "@/components/skeletons/FeaturedBooksSkeleton";
import FeaturedBlogsSkeleton from "@/components/skeletons/FeaturedBlogsSkeleton";
import FeaturedPostersSkeleton from "@/components/skeletons/FeaturedPostersSkeleton";
import FeaturedReviewsSkeleton from "@/components/skeletons/FeaturedReviewsSkeleton";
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
        <FeaturedBooksSkeleton />
        <FeaturedBlogsSkeleton />
        <FeaturedPostersSkeleton />
        <FeaturedReviewsSkeleton />
        <FooterSkeleton />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="animate-contentFade">
        <Landing />
        <FeaturedBooks />
        <FeaturedBlogs />
        <FeaturedPosters />
        <FeaturedReviews />
        <Footer />
      </main>
    </>
  );
}