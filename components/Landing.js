"use client";

import { useState } from "react";
import Link from "next/link";
import LiquidGlassPanel from "./LiquidGlassPanel";
import GlassDistortionFilter from "./GlassDistortionFilter";

export default function Landing() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-obsidian px-6 py-28 md:py-36"
    >
      {/* Theme-color gradient shown whenever the background video can't load */}
      {videoFailed && <div className="landing-gradient-fallback" />}

      {/* Full-page background video */}
      {!videoFailed && (
        <video
          className="landing-background-video"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
        >
          <source
            src="/images/landing-video.mp4"
            type="video/mp4"
            onError={() => setVideoFailed(true)}
          />
        </video>
      )}

      {/* Dark overlay for readability */}
      <div className="landing-video-overlay" />

      <GlassDistortionFilter />

      <div className="hero-grid relative z-10 mx-auto w-full max-w-6xl">
        {/* Left side */}
        <div className="hero-left">
          <span className="hero-kicker">Novelist &amp; Librarian</span>

          <h1 className="hero-name">S.A SHAH</h1>

          <p className="hero-tagline">
            A novelist, author, and librarian, drawn to the stories that live between what is said and what is felt.
          </p>

         <div className="hero-actions">
  <Link href="/books" className="hero-btn hero-btn-primary">
    SHOP →
  </Link>
  <a href="/contact" className="hero-btn hero-btn-ghost">
    Get in Touch
  </a>
</div>
</div>

        {/* Right side - portrait */}
        <div className="hero-right">
          <div className="hero-portrait-frame">
            <span className="hero-portrait-caption">S. A. Shah — Portrait</span>

            <LiquidGlassPanel className="hero-portrait-panel">
              {!photoFailed ? (
                <img
                  src="/images/portrait.png"
                  alt="Portrait of S. A. Shah"
                  className="hero-portrait-img"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="hero-portrait-fallback">
                  Add portrait.jpg to /public/images
                </div>
              )}
            </LiquidGlassPanel>
          </div>
        </div>
      </div>

      {/* Scroll to explore */}
      <a href="#books" className="hero-scroll-indicator">
        <span>Scroll to Explore</span>
        <span className="hero-scroll-mouse">
          <span className="hero-scroll-mouse-dot" />
        </span>
      </a>
    </section>
  );
}