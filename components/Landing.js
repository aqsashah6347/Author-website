"use client";

import { useState } from "react";
import LiquidGlassPanel from "./LiquidGlassPanel";
import GlassDistortionFilter from "./GlassDistortionFilter";

export default function Landing() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-obsidian px-6 py-28 md:py-36"
    >
      {/* Full-page background video */}
      <video
        className="landing-background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/images/landing-video.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for readability */}
      <div className="landing-video-overlay" />

      <GlassDistortionFilter />

      <div className="hero-grid relative z-10 mx-auto w-full max-w-6xl">
        {/* Left side */}
        <div className="hero-left">
         

          <h1 className="hero-name">S.A SHAH</h1>

          <p className="hero-tagline">
            Product designer &amp; full-stack developer building considered,
            high-craft software. Placeholder line — swap this for your own
            introduction.
          </p>

          <div className="hero-actions">
            <a href="#work" className="hero-btn hero-btn-primary">
              View Work →
            </a>
            <a href="#contact" className="hero-btn hero-btn-ghost">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right side - portrait */}
        <div className="hero-right">
          <div className="hero-portrait-frame">
            

            <LiquidGlassPanel className="hero-portrait-panel">
              {!photoFailed ? (
                <img
                  src="/images/portrait.jpg"
                  alt="Portrait of Jordan Vale"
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
    </section>
  );
}