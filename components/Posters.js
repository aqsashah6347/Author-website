"use client";

import { useEffect, useRef, useState } from "react";
import { posters, posterCategories } from "@/data/posters";

// Placeholder art tile — swap the inner icon/background combo for a real
// <img src="/images/posters/..."> once scanned artwork is available.
function PosterArt({ poster, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2px] ring-1 ring-bronze/50 ${className}`}
      style={{ background: poster.art, boxShadow: "0 20px 40px rgba(0,0,0,0.45)" }}
    >
      <div className="absolute inset-[8px] border border-cream/15" />

      {/* placeholder-image glyph, stands in until real artwork ships */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="text-cream/25">
          <rect x="2.5" y="3.5" width="19" height="17" rx="1" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="8" cy="9" r="1.6" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M4 17.5L9 12.5L12.5 16L16 12L20 16.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-deep/60 via-transparent to-transparent" />

      <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-obsidian/70 backdrop-blur-sm text-cream/90 ring-1 ring-cream/15 rounded-[1px]">
        {poster.category}
      </span>
    </div>
  );
}

function PosterCard({ poster, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(poster)}
      data-poster-card
      className="group snap-start shrink-0 w-[168px] sm:w-[200px] md:w-[220px] text-left cursor-pointer"
    >
      <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
        <PosterArt
          poster={poster}
          className="aspect-[2/3] w-full transition-shadow duration-300 group-hover:ring-cream/60"
        />
      </div>
      <div className="mt-4">
        <h4 className="font-serif text-base md:text-lg text-cream leading-snug group-hover:text-bone transition-colors duration-300">
          {poster.title}
        </h4>
        <p className="mt-1 text-xs text-bone/60 leading-snug">{poster.subtitle}</p>
        <div className="mt-2.5 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-taupe">
          <span>{poster.edition}</span>
          <span className="w-1 h-1 rounded-full bg-bronze" />
          <span>{poster.year}</span>
        </div>
      </div>
    </button>
  );
}

function ArrowButton({ direction, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Scroll posters left" : "Scroll posters right"}
      className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full border border-bronze/60 text-cream/80 transition-all duration-300 hover:border-cream/70 hover:text-cream disabled:opacity-30 disabled:pointer-events-none"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path
          d={direction === "prev" ? "M15 5L8 12L15 19" : "M9 5L16 12L9 19"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

// Full-page poster viewer — info bar (with the back button) pinned to the
// top of the screen, large poster centered below it.
function PosterLightbox({ poster, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] bg-obsidian overflow-y-auto animate-contentFade">
      {/* top info bar */}
      <div className="sticky top-0 z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 sm:px-8 py-5 bg-obsidian/95 backdrop-blur-md border-b border-bronze/50">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-taupe hover:text-cream transition-colors duration-300 shrink-0"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 5L8 12L15 19"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to Gallery
        </button>

        <div className="sm:text-right">
          <div className="flex items-center gap-2 sm:justify-end text-[10px] tracking-[0.2em] uppercase text-taupe">
            <span>{poster.category}</span>
            <span className="w-1 h-1 rounded-full bg-bronze" />
            <span>{poster.edition}</span>
            <span className="w-1 h-1 rounded-full bg-bronze" />
            <span>{poster.year}</span>
          </div>
          <h3 className="mt-1 font-serif italic text-xl sm:text-2xl text-cream leading-snug">
            {poster.title}
          </h3>
          <p className="text-xs sm:text-sm text-bone/60">{poster.subtitle}</p>
        </div>
      </div>

      {/* big poster display */}
      <div className="flex items-center justify-center px-6 py-10 sm:py-14 min-h-[calc(100vh-96px)]">
        <PosterArt
          poster={poster}
          className="w-full max-w-[520px] aspect-[2/3]"
        />
      </div>
    </div>
  );
}

export default function Posters() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openPoster, setOpenPoster] = useState(null);
  const trackRef = useRef(null);

  const filtered =
    activeCategory === "All"
      ? posters
      : posters.filter((p) => p.category === activeCategory);

  const scrollByCards = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-poster-card]");
    const step = card ? card.getBoundingClientRect().width + 24 : 240;
    track.scrollBy({ left: dir === "prev" ? -step * 2 : step * 2, behavior: "smooth" });
  };

  return (
    <section
      id="posters"
      className="relative w-full bg-obsidian py-12 md:py-16 px-4 md:px-6 overflow-hidden"
    >
      {/* ambient glow, matches Books/Articles/Landing radial treatment */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* section header — mirrors Books/Articles header pattern */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-6 md:mb-8">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
              ⚜ Gallery ⚜
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
              The Poster Wall
            </h2>
          </div>

          {/* arrow nav — hidden on touch-first small screens where swipe rules */}
          <div className="hidden sm:flex items-center gap-3">
            <ArrowButton direction="prev" onClick={() => scrollByCards("prev")} />
            <ArrowButton direction="next" onClick={() => scrollByCards("next")} />
          </div>
        </div>

        {/* category filter pills */}
        <div
          className="flex items-center gap-2.5 overflow-x-auto scrollbar-bronze pb-1 -mx-1 px-1 mb-6 md:mb-8"
          role="tablist"
          aria-label="Filter posters by category"
        >
          {posterCategories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-4 py-2 text-[10px] md:text-[11px] tracking-[0.2em] uppercase rounded-full border transition-all duration-300 ${
                  isActive
                    ? "border-cream/70 bg-cream/10 text-cream"
                    : "border-bronze/50 text-taupe hover:border-bronze hover:text-bone"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* ------- poster carousel ------- */}
        {filtered.length > 0 ? (
          <div
            ref={trackRef}
            className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-bronze pb-4 -mx-6 px-6 md:mx-0 md:px-0"
          >
            {filtered.map((poster) => (
              <PosterCard key={poster.slug} poster={poster} onOpen={setOpenPoster} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-taupe">No posters in this category yet.</p>
        )}
      </div>

      {openPoster && (
        <PosterLightbox poster={openPoster} onClose={() => setOpenPoster(null)} />
      )}
    </section>
  );
}