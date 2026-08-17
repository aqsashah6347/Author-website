"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import OptionWheel from "./OptionWheel";
import ShinyText from "./ShinyText";
import { blogPosts } from "@/data/blog-posts";

const BLOG_POSTS = blogPosts.map((post) => ({
  label: post.title,
  href: `/blog/${post.slug}`,
}));

const POSTERS = [
  "The Hollow Estate",
  "Whispers of Ash",
  "The Cartographer's Grief",
  "Ember & Bone",
  "The Quiet Inheritance",
  "Salt for the Dead",
];

export default function Landing() {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [videoFailed, setVideoFailed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [mediaReady, setMediaReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    setTilt({
      rx: clampedY * -4,
      ry: clampedX * 4,
      px: clampedX * 10,
      py: clampedY * 10,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  }, []);

  useEffect(() => {
    if (reduceMotion || videoFailed) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().catch(() => {});
  }, [reduceMotion, videoFailed]);

  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-obsidian flex items-center justify-center px-6"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 42%, rgba(61,55,50,0.35) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div
        ref={stageRef}
        className="relative w-full max-w-[1100px] mx-auto z-10"
        style={{ aspectRatio: "1100 / 680" }}
      >
        <svg
          viewBox="0 0 1100 680"
          className="absolute inset-0 w-full h-full z-0"
          fill="none"
        >
          <circle cx="380" cy="340" r="330" stroke="#3d3732" strokeWidth="1" opacity="0.55" />
          <circle cx="720" cy="340" r="330" stroke="#3d3732" strokeWidth="1" opacity="0.55" />
          <circle cx="550" cy="340" r="272" stroke="#3d3732" strokeWidth="1" opacity="0.85" />
          <line x1="40" y1="340" x2="1060" y2="340" stroke="#3d3732" strokeWidth="1" opacity="0.6" />
          <circle cx="95" cy="340" r="5" stroke="#8c857b" strokeWidth="1" />
          <circle cx="1005" cy="340" r="5" stroke="#8c857b" strokeWidth="1" />
          <circle cx="278" cy="340" r="4" fill="#e6e2dc" />
          <circle cx="822" cy="340" r="4" fill="#e6e2dc" />
          <circle cx="550" cy="57" r="4" fill="#e6e2dc" />
          <g transform="translate(550,623) rotate(45)" stroke="#8c857b" strokeWidth="1">
            <line x1="-6" y1="0" x2="6" y2="0" />
            <line x1="0" y1="-6" x2="0" y2="6" />
          </g>
          <g transform="translate(238,222) rotate(45)">
            <rect x="-6" y="-6" width="12" height="12" stroke="#8c857b" strokeWidth="1" />
          </g>
          <g transform="translate(862,222) rotate(45)">
            <rect x="-6" y="-6" width="12" height="12" stroke="#8c857b" strokeWidth="1" />
          </g>
          <path d="M 165 300 Q 145 340 165 380" stroke="#8c857b" strokeWidth="1" opacity="0.7" />
          <path d="M 935 300 Q 955 340 935 380" stroke="#8c857b" strokeWidth="1" opacity="0.7" />
          <g stroke="#8c857b" strokeWidth="1" opacity="0.6">
            <line x1="380" y1="644" x2="380" y2="656" />
            <line x1="374" y1="650" x2="386" y2="650" />
            <line x1="720" y1="644" x2="720" y2="656" />
            <line x1="714" y1="650" x2="726" y2="650" />
          </g>
        </svg>

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          style={{ width: "45.5%", aspectRatio: "1 / 1", perspective: "900px" }}
        >
          <div
            className="relative w-full h-full rounded-full overflow-hidden"
            style={{
              transform: `translate3d(${tilt.px}px, ${tilt.py}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 500ms cubic-bezier(0.22,1,0.36,1)",
              boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
            }}
          >
            {!videoFailed && (
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover scale-[1.09] -translate-x-[1%] -translate-y-[1%]"
                src="/images/landing-video.mp4"
                poster="/images/hero-trees.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onLoadedData={() => setMediaReady(true)}
                onError={() => setVideoFailed(true)}
              />
            )}
            {videoFailed && (
              <img
                src="/images/hero-trees.jpg"
                alt="A crimson autumn forest"
                className="absolute inset-0 w-full h-full object-cover scale-[1.09] -translate-x-[1%] -translate-y-[1%]"
                onLoad={() => setMediaReady(true)}
              />
            )}

            <div
              className="video-loader-overlay absolute inset-0 z-30 flex items-center justify-center bg-obsidian/45"
              style={{
                opacity: mediaReady ? 0 : 1,
                pointerEvents: mediaReady ? "none" : "auto",
              }}
              aria-hidden={mediaReady}
            >
              <span className="video-loader-ring w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div className="absolute inset-0 pointer-events-none mix-blend-screen bg-[length:250%_250%] animate-heroSheen"
              style={{
                backgroundImage: `linear-gradient(
                  115deg,
                  transparent 30%,
                  rgba(244, 240, 235, 0.12) 48%,
                  transparent 62%
                )`
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(20,18,16,0.15) 0%, rgba(20,18,16,0.35) 45%, rgba(20,18,16,0.72) 100%)",
              }}
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-bronze/60 rounded-full" />
          </div>
        </div>

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center px-6 w-[70%] z-20 pointer-events-none"
        >
          <div
            className="font-serif italic leading-[1.1]"
            style={{
              fontSize: "clamp(2.25rem, 5.2vw, 4.25rem)",
              textShadow: "0 4px 28px rgba(0,0,0,0.55)",
            }}
          >
            <ShinyText
              text="S. S. Shah"
              speed={1.9}
              delay={0}
              color="#f4f0eb"
              shineColor="#ffffff"
              spread={70}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
            />
          </div>
          <div className="mt-5 flex flex-col items-center gap-3">
            <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-bone/90">
              Placeholder Tagline Goes Here
            </span>
            <span className="block w-16 h-px bg-bronze" />
          </div>
        </div>

        <p className="absolute left-1/2 -translate-x-1/2 bottom-[3%] font-serif italic text-taupe text-sm tracking-wide z-20">
          A New Chapter
        </p>
      </div>

      <div className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 h-[300px] w-[26%] flex-col items-start justify-center z-20 overflow-hidden">
        <span
          className="font-serif text-xs uppercase text-taupe mb-3 tracking-[0.35em]"
          style={{ paddingLeft: "40px" }}
        >
          ⚜ Blogs ⚜
        </span>
        <div style={{ height: "260px", width: "100%" }}>
          <OptionWheel
            items={BLOG_POSTS}
            defaultSelected={2}
            textColor="#8c857b"
            activeColor="#f4f0eb"
            side="left"
            fontSize={0.85}
            spacing={1.5}
            curve={1}
            tilt={6}
            blur={2}
            fade={0.3}
            smoothing={250}
            inset={40}
            loop={false}
            draggable
          />
        </div>
      </div>

      <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 h-[300px] w-[26%] flex-col items-end justify-center z-20 overflow-hidden">
        <span
          className="font-serif text-xs uppercase text-taupe mb-3 tracking-[0.35em]"
          style={{ paddingRight: "40px" }}
        >
          ⚜ Posters ⚜
        </span>
        <div style={{ height: "260px", width: "100%" }}>
          <OptionWheel
            items={POSTERS}
            defaultSelected={2}
            textColor="#8c857b"
            activeColor="#f4f0eb"
            side="right"
            fontSize={0.85}
            spacing={1.5}
            curve={1}
            tilt={6}
            blur={2}
            fade={0.3}
            smoothing={250}
            inset={40}
            loop={false}
            draggable
          />
        </div>
      </div>
    </section>
  );
}