"use client";

import { useEffect, useRef, useState } from "react";
import {
  StarIcon,
  QuoteIcon,
  PlusIcon,
  TrophyIcon,
  MedalIcon,
  LaurelIcon,
  RibbonIcon,
  GraduationCapIcon,
  BookOpenIcon,
  BookmarkIcon,
  SparkleIcon,
} from "@/components/ReviewsRecognitionIcons";
import {
  readerReviews,
  awards,
  thesisResearch,
} from "@/data/reviews-recognition";

const VIEWS = [
  { id: "reviews", label: "Reader Reviews" },
  { id: "awards", label: "Awards & Recognition" },
  { id: "research", label: "Academic Research" },
];

const AUTOPLAY_MS = 7000;
const TRANSITION_MS = 420;

function StarRow({ rating = 5, size = "w-3.5 h-3.5" }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`${size} ${i < rating ? "text-crimson" : "text-bronze/40"}`}
        />
      ))}
    </div>
  );
}

function iconForAward(icon, className) {
  switch (icon) {
    case "medal":
      return <MedalIcon className={className} />;
    case "laurel":
      return <LaurelIcon className={className} />;
    case "ribbon":
      return <RibbonIcon className={className} />;
    case "star":
      return <SparkleIcon className={className} />;
    default:
      return <TrophyIcon className={className} />;
  }
}

/* ---------------- Reader Reviews View ---------------- */
function ReviewsView({ onAddReview }) {
  const rotations = [-2.5, 1.5, -1, 2, -2, 1.2];
  const spans = [
    "sm:col-span-7 sm:row-span-2",
    "sm:col-span-5 sm:row-span-1",
    "sm:col-span-5 sm:row-span-1",
    "sm:col-span-4 sm:row-span-2",
    "sm:col-span-4 sm:row-span-1",
    "sm:col-span-4 sm:row-span-1",
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 sm:auto-rows-[110px] gap-4 md:gap-5">
      {readerReviews.slice(0, 5).map((review, i) => (
        <div
          key={review.author + i}
          className={`rr-card group relative col-span-full ${spans[i]} rounded-2xl border border-bronze/40 bg-gradient-to-br from-bronze/15 via-obsidian-deep/40 to-transparent p-6 flex flex-col justify-between overflow-hidden`}
          style={{ "--rr-rot": `${rotations[i]}deg`, "--rr-d": `${i * 90}ms` }}
        >
          <QuoteIcon className="absolute -top-2 -left-1 w-14 h-14 text-bronze/20" />
          <SparkleIcon className="rr-twinkle absolute top-4 right-4 w-3 h-3 text-taupe/70" />

          <div className="relative z-10">
            <StarRow rating={review.rating} />
            <p className="mt-3 font-serif italic text-cream text-sm md:text-[15px] leading-snug">
              &ldquo;{review.quote}&rdquo;
            </p>
          </div>

          <p className="relative z-10 mt-4 text-[10px] tracking-[0.2em] uppercase text-taupe">
            — {review.author} · {review.source}
          </p>
        </div>
      ))}

      <button
        type="button"
        onClick={onAddReview}
        className={`rr-card group relative col-span-full ${spans[5]} rounded-2xl border-2 border-dashed border-bronze/50 hover:border-cream/70 hover:bg-bronze/10 transition-colors duration-300 flex flex-col items-center justify-center gap-2`}
        style={{ "--rr-d": `${5 * 90}ms` }}
      >
        <PlusIcon className="w-6 h-6 text-cream" />
        <span className="font-serif italic text-cream text-sm">
          Add a Review
        </span>
        <span className="text-[9px] tracking-[0.25em] uppercase text-taupe">
          Share your thoughts
        </span>
      </button>
    </div>
  );
}

/* ---------------- Awards & Recognition View ---------------- */
function AwardsView() {
  const featured = awards.find((a) => a.featured) || awards[0];
  const orbiting = awards.filter((a) => a !== featured);
  const positions = [
    { top: "4%", left: "12%", rotate: "-6deg" },
    { top: "8%", left: "74%", rotate: "5deg" },
    { top: "64%", left: "4%", rotate: "4deg" },
    { top: "70%", left: "78%", rotate: "-4deg" },
    { top: "40%", left: "90%", rotate: "3deg" },
  ];

  return (
    <div>
      {/* Desktop / tablet: orbit composition */}
      <div className="hidden sm:block relative mx-auto w-full max-w-[640px] h-[480px]">
        <div className="rr-glow absolute top-1/2 left-1/2 w-56 h-56 -translate-x-1/2 -translate-y-1/2 rounded-full" />

        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="rr-confetti absolute w-1 h-1 rounded-full bg-crimson/70"
            style={{
              top: `${8 + ((i * 9) % 80)}%`,
              left: `${(i * 37) % 100}%`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div
            className="rr-card w-52 rounded-2xl border border-bronze/50 bg-obsidian-deep/70 backdrop-blur-sm p-6 flex flex-col items-center text-center"
            style={{ "--rr-d": "0ms" }}
          >
            <TrophyIcon className="w-10 h-10 text-crimson" />
            <span className="mt-3 font-serif italic text-cream text-base leading-snug">
              {featured.title}
            </span>
            <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-taupe">
              {featured.org} · {featured.year}
            </span>
          </div>
        </div>

        {orbiting.slice(0, 5).map((award, i) => (
          <div
            key={award.title}
            className="rr-float absolute w-32 rounded-xl border border-bronze/40 bg-obsidian/70 backdrop-blur-sm p-3 text-center"
            style={{
              top: positions[i].top,
              left: positions[i].left,
              "--rr-rot": positions[i].rotate,
              "--rr-d": `${(i + 1) * 100}ms`,
            }}
          >
            {iconForAward(award.icon, "w-5 h-5 mx-auto text-taupe")}
            <span className="block mt-2 text-[10px] leading-tight text-bone">
              {award.title}
            </span>
            <span className="block text-[9px] tracking-[0.1em] uppercase text-taupe">
              {award.year}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile: simple stacked list, featured award first */}
      <div className="sm:hidden flex flex-col gap-4">
        <div className="rr-card rounded-2xl border border-bronze/50 bg-obsidian-deep/70 p-6 flex flex-col items-center text-center">
          <TrophyIcon className="w-10 h-10 text-crimson" />
          <span className="mt-3 font-serif italic text-cream text-base">
            {featured.title}
          </span>
          <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-taupe">
            {featured.org} · {featured.year}
          </span>
        </div>

        {orbiting.map((award, i) => (
          <div
            key={award.title}
            className="rr-card rounded-xl border border-bronze/40 bg-obsidian/70 p-4 flex items-center gap-3"
            style={{ "--rr-d": `${(i + 1) * 90}ms` }}
          >
            {iconForAward(award.icon, "w-5 h-5 text-taupe shrink-0")}
            <div>
              <span className="block text-sm text-bone">{award.title}</span>
              <span className="block text-[10px] tracking-[0.15em] uppercase text-taupe">
                {award.org} · {award.year}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Academic Research View ---------------- */
function ResearchView() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 md:gap-8 items-stretch">
      <div
        className="rr-card rounded-2xl border border-bronze/40 bg-gradient-to-b from-bronze/15 to-transparent p-8 flex flex-col items-center text-center justify-center"
        style={{ "--rr-d": "0ms" }}
      >
        <div className="w-16 h-16 rounded-full border border-cream/40 flex items-center justify-center font-serif italic text-cream text-lg">
          {thesisResearch.universityInitials}
        </div>
        <GraduationCapIcon className="mt-4 w-7 h-7 text-taupe" />
        <span className="mt-3 font-serif text-cream text-sm leading-snug">
          {thesisResearch.university}
        </span>
        <span className="mt-2 text-[10px] tracking-[0.2em] uppercase text-taupe">
          Researched by
        </span>
        <span className="mt-1 text-sm text-bone">
          {thesisResearch.researcher}
        </span>
      </div>

      <div
        className="rr-card relative rounded-2xl border border-bronze/40 bg-obsidian-deep/60 p-8 md:p-10 overflow-hidden"
        style={{ "--rr-d": "140ms" }}
      >
        <BookmarkIcon className="absolute top-0 right-6 w-8 h-10 text-crimson/80" />
        <BookOpenIcon className="absolute bottom-6 right-6 w-8 h-8 text-bronze/30" />

        <span className="text-[10px] tracking-[0.3em] uppercase text-taupe">
          MPhil Thesis
        </span>
        <h3 className="mt-2 font-serif italic text-cream text-xl md:text-2xl leading-snug max-w-[42ch]">
          {thesisResearch.title}
        </h3>

        <div className="mt-6 border-l-2 border-crimson/60 pl-5">
          <QuoteIcon className="w-6 h-6 text-bronze/40 mb-2" />
          <p className="font-serif italic text-bone/90 text-sm md:text-[15px] leading-relaxed max-w-[52ch]">
            {thesisResearch.extract}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Add Review Modal ---------------- */
function AddReviewModal({ onClose }) {
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // NOTE: no backend endpoint is wired up yet — this only shows a local
    // confirmation state. Connect this to your API route (e.g. a POST to
    // /api/reviews) once one exists.
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-obsidian/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-bronze/50 bg-obsidian-deep p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-taupe hover:text-cream transition-colors"
        >
          <PlusIcon className="w-5 h-5 rotate-45" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <span className="text-4xl">✦</span>
            <p className="mt-4 font-serif italic text-cream text-lg">
              Thank you for your review!
            </p>
            <p className="mt-2 text-sm text-taupe">It means a lot.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <h3 className="font-serif italic text-cream text-xl">
              Add a Review
            </h3>

            <label className="flex flex-col gap-2 text-xs tracking-[0.15em] uppercase text-taupe">
              Your Name
              <input
                required
                type="text"
                className="rounded-lg bg-obsidian border border-bronze/50 px-3 py-2 text-sm text-bone normal-case tracking-normal focus:outline-none focus:border-cream/60"
              />
            </label>

            <div className="flex flex-col gap-2 text-xs tracking-[0.15em] uppercase text-taupe">
              Rating
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setRating(i + 1)}
                    aria-label={`${i + 1} star`}
                  >
                    <StarIcon
                      className={`w-6 h-6 ${
                        i < rating ? "text-crimson" : "text-bronze/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-2 text-xs tracking-[0.15em] uppercase text-taupe">
              Your Review
              <textarea
                required
                rows={4}
                className="rounded-lg bg-obsidian border border-bronze/50 px-3 py-2 text-sm text-bone normal-case tracking-normal leading-relaxed focus:outline-none focus:border-cream/60"
              />
            </label>

            <button
              type="submit"
              className="hero-btn hero-btn-primary justify-center mt-2"
            >
              Submit Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------------- Main Section ---------------- */
export default function FeaturedReviews() {
  const [viewIndex, setViewIndex] = useState(0);
  const [phase, setPhase] = useState("in"); // "in" | "out"
  const [paused, setPaused] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);
  const reducedMotionRef = useRef(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  function goToView(nextIndex) {
    if (nextIndex === viewIndex) return;

    if (reducedMotionRef.current) {
      setViewIndex(nextIndex);
      return;
    }

    setPhase("out");
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setViewIndex(nextIndex);
      setPhase("in");
    }, TRANSITION_MS);
  }

  useEffect(() => {
    if (paused || showAddReview || reducedMotionRef.current) return undefined;

    const interval = setInterval(() => {
      goToView((viewIndex + 1) % VIEWS.length);
    }, AUTOPLAY_MS);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewIndex, paused, showAddReview]);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function handleTabClick(index) {
    setPaused(true);
    goToView(index);
  }

  const activeView = VIEWS[viewIndex].id;

  return (
    <section
      id="reviews"
      className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center mb-8 md:mb-10">
          <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-3">
            ⚜ Praise & Recognition ⚜
          </span>
          <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
            Reviews & Recognition
          </h2>

          <div
            role="tablist"
            aria-label="Reviews and recognition views"
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {VIEWS.map((view, index) => (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={index === viewIndex}
                onClick={() => handleTabClick(index)}
                className={`px-4 py-2 rounded-full text-[11px] tracking-[0.15em] uppercase border transition-colors duration-300 ${
                  index === viewIndex
                    ? "border-cream text-cream bg-bronze/20"
                    : "border-bronze/40 text-taupe hover:border-bronze hover:text-bone"
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeView}
          className={`rr-view ${phase === "out" ? "rr-view-out" : "rr-view-in"}`}
        >
          {activeView === "reviews" && (
            <ReviewsView onAddReview={() => setShowAddReview(true)} />
          )}
          {activeView === "awards" && <AwardsView />}
          {activeView === "research" && <ResearchView />}
        </div>
      </div>

      {showAddReview && (
        <AddReviewModal onClose={() => setShowAddReview(false)} />
      )}
    </section>
  );
}