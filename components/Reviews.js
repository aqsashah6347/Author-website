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
  BookOpenIcon,
  BookmarkIcon,
  SparkleIcon,
  GlobeIcon,
  NewspaperIcon,
  ArrowUpRightIcon,
} from "@/components/ReviewsRecognitionIcons";
import {
  fetchReaderReviews,
  fetchAwards,
  fetchThesisResearch,
  fetchStats,
  fetchPressMentions,
  fetchSpotlightQuote,
  fetchPraisePhrases,
} from "@/lib/apiClient";

/* ---------------- Scroll-reveal hook ---------------- */
function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/* ---------------- Tile wrapper (scroll reveal + rotation + hover) ---------------- */
function Tile({ className = "", rotate = 0, delay = 0, children }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`rp-tile ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--rp-rot": `${rotate}deg`, "--rp-d": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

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

function iconForStat(icon, className) {
  switch (icon) {
    case "book":
      return <BookOpenIcon className={className} />;
    case "globe":
      return <GlobeIcon className={className} />;
    default:
      return <StarIcon className={className} />;
  }
}

/* ---------------- Card content pieces ---------------- */

function ReviewCard({ review, big = false }) {
  return (
    <div className="relative h-full rounded-2xl border border-bronze/40 bg-gradient-to-br from-bronze/15 via-obsidian-deep/40 to-transparent p-5 md:p-6 flex flex-col justify-between overflow-hidden">
      <QuoteIcon
        className={`absolute -top-2 -left-1 text-bronze/20 ${
          big ? "w-20 h-20" : "w-14 h-14"
        }`}
      />
      <SparkleIcon className="rr-twinkle absolute top-4 right-4 w-3 h-3 text-taupe/70" />

      <div className="relative z-10">
        <StarRow rating={review.rating} />
        <p
          className={`mt-3 font-serif italic text-cream leading-snug ${
            big ? "text-lg md:text-2xl" : "text-sm md:text-[15px]"
          }`}
        >
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <p className="relative z-10 mt-4 text-[10px] tracking-[0.2em] uppercase text-taupe">
        — {review.author} · {review.source}
      </p>
    </div>
  );
}

function StatCard({ stat }) {
  return (
    <div className="h-full rounded-2xl border border-bronze/40 bg-obsidian-deep/60 p-5 md:p-6 flex flex-col items-center justify-center text-center gap-2">
      <div className="w-9 h-9 rounded-full border border-bronze/50 flex items-center justify-center">
        {iconForStat(stat.icon, "w-4 h-4 text-crimson")}
      </div>
      <span className="font-serif text-cream text-3xl md:text-4xl leading-none">
        {stat.value}
      </span>
      <span className="text-[10px] tracking-[0.2em] uppercase text-taupe">
        {stat.label}
      </span>
    </div>
  );
}

function PressCard({ mention }) {
  return (
    <div className="relative h-full rounded-2xl border border-bronze/40 bg-obsidian-deep/60 p-5 md:p-6 flex flex-col justify-between overflow-hidden">
      <NewspaperIcon className="absolute -bottom-3 -right-3 w-16 h-16 text-bronze/15" />
      <div className="relative z-10 flex items-center gap-2 pb-2 mb-2 border-b border-bronze/30">
        <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
        <span className="text-[10px] tracking-[0.25em] uppercase text-taupe">
          {mention.outlet}
        </span>
      </div>
      <p className="relative z-10 font-serif italic text-bone text-sm md:text-[15px] leading-relaxed">
        &ldquo;{mention.blurb}&rdquo;
      </p>
    </div>
  );
}

function FeaturedAwardStamp({ award }) {
  return (
    <div className="h-full rounded-2xl border border-bronze/40 bg-gradient-to-b from-bronze/20 to-transparent p-6 flex flex-col items-center justify-center text-center gap-3">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-2 border-double border-cream/40 flex items-center justify-center">
          <TrophyIcon className="w-9 h-9 text-crimson" />
        </div>
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-5"
          style={{
            background: "var(--color-crimson)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            opacity: 0.7,
          }}
        />
      </div>
      <span className="mt-2 font-serif italic text-cream text-base md:text-lg leading-snug max-w-[18ch]">
        {award.title}
      </span>
      <span className="text-[10px] tracking-[0.2em] uppercase text-taupe">
        {award.org} · {award.year}
      </span>
    </div>
  );
}

function AwardPennant({ award, rotate = 0, delay = 0 }) {
  return (
    <div
      className="rp-pennant relative mx-auto w-full max-w-[170px]"
      style={{ "--rp-rot": `${rotate}deg`, animationDelay: `${delay}ms` }}
    >
      <div
        className="rounded-t-xl border border-bronze/40 bg-obsidian-deep/70 backdrop-blur-sm px-4 pt-5 pb-6 text-center"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)" }}
      >
        {iconForAward(award.icon, "w-6 h-6 mx-auto text-taupe")}
        <span className="block mt-2 text-[11px] leading-tight text-bone">
          {award.title}
        </span>
        <span className="block mt-1 text-[9px] tracking-[0.15em] uppercase text-taupe">
          {award.org} · {award.year}
        </span>
      </div>
    </div>
  );
}

function SpotlightBanner({ item }) {
  return (
    <div className="relative h-full rounded-2xl border border-bronze/40 bg-obsidian-deep/60 px-6 py-10 md:px-16 md:py-14 flex flex-col items-center text-center justify-center overflow-hidden">
      <div className="rr-glow pointer-events-none absolute top-1/2 left-1/2 w-72 h-72 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <span className="relative z-10 font-serif italic text-bronze/40 text-7xl md:text-8xl leading-none select-none">
        &ldquo;
      </span>
      <p className="relative z-10 -mt-6 md:-mt-10 font-serif italic text-cream text-xl md:text-3xl leading-snug max-w-[52ch]">
        {item.quote}
      </p>
      <div className="relative z-10 mt-6 flex items-center gap-3">
        <span className="w-8 h-px bg-crimson" />
        <span className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          {item.author} · {item.role}
        </span>
        <span className="w-8 h-px bg-crimson" />
      </div>
    </div>
  );
}

function ResearchSpotlight({ data }) {
  return (
    <div className="relative h-full rounded-2xl border border-bronze/40 bg-obsidian-deep/60 p-6 md:p-10 overflow-hidden">
      <BookmarkIcon className="absolute top-0 right-6 w-8 h-10 text-crimson/80" />
      <BookOpenIcon className="absolute bottom-6 right-6 w-8 h-8 text-bronze/30" />

      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 shrink-0 rounded-full border border-cream/40 flex items-center justify-center font-serif italic text-cream text-base">
          {data.universityInitials}
        </div>
        <div>
          <span className="block text-[10px] tracking-[0.3em] uppercase text-taupe">
            MPhil Thesis · {data.university}
          </span>
          <span className="block mt-1 text-sm text-bone">
            Researched by {data.researcher}
          </span>
        </div>
      </div>

      <h3 className="font-serif italic text-cream text-lg md:text-2xl leading-snug max-w-[42ch]">
        {data.title}
      </h3>

      <div className="mt-5 border-l-2 border-crimson/60 pl-5">
        <QuoteIcon className="w-6 h-6 text-bronze/40 mb-2" />
        <p className="font-serif italic text-bone/90 text-sm md:text-[15px] leading-relaxed max-w-[56ch]">
          {data.extract}
        </p>
      </div>
    </div>
  );
}

function PraiseMarquee({ phrases }) {
  const loop = [...phrases, ...phrases];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="rp-marquee flex w-max items-center gap-3">
        {loop.map((phrase, i) => (
          <span
            key={`${phrase}-${i}`}
            className="shrink-0 rounded-full border border-bronze/40 px-4 py-2 text-[11px] tracking-[0.1em] uppercase text-bone/90 whitespace-nowrap"
          >
            <SparkleIcon className="inline-block w-2.5 h-2.5 mr-2 -mt-0.5 text-crimson" />
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Add Review Modal ---------------- */
function AddReviewModal({ onClose, onSubmitted }) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: name, quote: text, rating }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      onSubmitted?.(data);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="rounded-lg bg-obsidian border border-bronze/50 px-3 py-2 text-sm text-bone normal-case tracking-normal leading-relaxed focus:outline-none focus:border-cream/60"
              />
            </label>

            {error && (
              <p className="text-xs text-crimson -mt-2">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="hero-btn hero-btn-primary justify-center mt-2 disabled:opacity-60"
            >
              {loading ? "Submitting…" : "Submit Review"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------------- Main Page ---------------- */
export default function Reviews() {
  const [showAddReview, setShowAddReview] = useState(false);
  const [submittedReviews, setSubmittedReviews] = useState([]);

  const [readerReviews, setReaderReviews] = useState([]);
  const [awards, setAwards] = useState([]);
  const [thesisResearch, setThesisResearch] = useState(null);
  const [stats, setStats] = useState([]);
  const [pressMentions, setPressMentions] = useState([]);
  const [spotlightQuote, setSpotlightQuote] = useState(null);
  const [praisePhrases, setPraisePhrases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const pennantRotations = [-4, 3, -3, 4];

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetchReaderReviews(),
      fetchAwards(),
      fetchThesisResearch(),
      fetchStats(),
      fetchPressMentions(),
      fetchSpotlightQuote(),
      fetchPraisePhrases(),
    ])
      .then(
        ([
          reviewRows,
          awardRows,
          thesis,
          statRows,
          pressRows,
          spotlight,
          phrases,
        ]) => {
          if (cancelled) return;
          setReaderReviews(reviewRows);
          setAwards(awardRows);
          setThesisResearch(thesis);
          setStats(statRows);
          setPressMentions(pressRows);
          setSpotlightQuote(spotlight);
          setPraisePhrases(phrases);
        }
      )
      .catch((err) => {
        if (!cancelled) setLoadError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!cancelled) setSubmittedReviews(data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading || loadError || !thesisResearch || !spotlightQuote) {
    return (
      <section className="relative w-full bg-obsidian py-24 flex items-center justify-center min-h-[400px] text-center px-6">
        <p className={loadError ? "text-sm text-crimson" : "text-[11px] tracking-[0.25em] uppercase text-taupe"}>
          {loadError ? `Couldn\u2019t load this page (${loadError}).` : "Loading…"}
        </p>
      </section>
    );
  }

  const featuredAward = awards.find((a) => a.featured) || awards[0];
  const otherAwards = awards.filter((a) => a !== featuredAward);

  return (
    <section className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-10">
          <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-3">
            ⚜ Praise & Recognition ⚜
          </span>
          <h1 className="font-serif italic text-4xl md:text-6xl text-cream leading-tight">
            Reviews & Recognition
          </h1>
          <p className="mt-4 text-sm md:text-base text-bone/80 max-w-[52ch]">
            What readers, critics, and researchers have said — gathered in
            one place, exactly as unevenly wonderful as it sounds.
          </p>
        </div>

        {/* Praise phrase marquee */}
        <div className="mb-8 md:mb-12">
          <PraiseMarquee phrases={praisePhrases} />
        </div>

        {/* Broken bento mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-12 sm:auto-rows-[150px] gap-4 md:gap-5">
          {/* Block 1 */}
          <Tile
            className="col-span-full sm:col-span-7 sm:row-span-2"
            rotate={-1.5}
            delay={0}
          >
            <ReviewCard review={readerReviews[0]} big />
          </Tile>
          <Tile className="col-span-full sm:col-span-5 sm:row-span-1" delay={80}>
            <StatCard stat={stats[0]} />
          </Tile>
          <Tile
            className="col-span-full sm:col-span-5 sm:row-span-1"
            rotate={1.5}
            delay={160}
          >
            <PressCard mention={pressMentions[0]} />
          </Tile>

          {/* Block 2 */}
          <Tile className="col-span-full sm:col-span-3 sm:row-span-2" delay={0}>
            <FeaturedAwardStamp award={featuredAward} />
          </Tile>
          <Tile
            className="col-span-full sm:col-span-5 sm:row-span-1"
            rotate={-2}
            delay={90}
          >
            <ReviewCard review={readerReviews[1]} />
          </Tile>
          <Tile
            className="col-span-full sm:col-span-4 sm:row-span-1"
            rotate={2}
            delay={180}
          >
            <ReviewCard review={readerReviews[2]} />
          </Tile>
          <Tile className="col-span-full sm:col-span-4 sm:row-span-1" delay={100}>
            <StatCard stat={stats[1]} />
          </Tile>
          <Tile
            className="col-span-full sm:col-span-5 sm:row-span-1"
            rotate={-1}
            delay={220}
          >
            <ReviewCard review={readerReviews[3]} />
          </Tile>

          {/* Block 3 — pennant wall */}
          {otherAwards.map((award, i) => (
            <Tile
              key={award.title}
              className="col-span-full sm:col-span-3 sm:row-span-1 flex items-start justify-center"
              delay={i * 90}
            >
              <AwardPennant
                award={award}
                rotate={pennantRotations[i % pennantRotations.length]}
                delay={i * 300}
              />
            </Tile>
          ))}

          {/* Block 4 — spotlight statement */}
          <Tile className="col-span-full sm:col-span-12 sm:row-span-2" delay={0}>
            <SpotlightBanner item={spotlightQuote} />
          </Tile>

          {/* Block 5 */}
          <Tile className="col-span-full sm:col-span-7 sm:row-span-2" delay={0}>
            <ResearchSpotlight data={thesisResearch} />
          </Tile>
          <Tile className="col-span-full sm:col-span-5 sm:row-span-1" delay={90}>
            <StatCard stat={stats[2]} />
          </Tile>
          <Tile
            className="col-span-full sm:col-span-5 sm:row-span-1"
            rotate={1.2}
            delay={180}
          >
            <ReviewCard review={readerReviews[4]} />
          </Tile>

          {/* Block 6 — CTA + as seen in */}
          <Tile className="col-span-full sm:col-span-5 sm:row-span-1" delay={0}>
            <button
              type="button"
              onClick={() => setShowAddReview(true)}
              className="group relative h-full w-full rounded-2xl border-2 border-dashed border-bronze/50 hover:border-cream/70 hover:bg-bronze/10 transition-colors duration-300 flex flex-col items-center justify-center gap-2"
            >
              <PlusIcon className="w-6 h-6 text-cream" />
              <span className="font-serif italic text-cream text-sm">
                Add a Review
              </span>
              <span className="flex items-center gap-1 text-[9px] tracking-[0.25em] uppercase text-taupe">
                Share your thoughts
                <ArrowUpRightIcon className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>
          </Tile>
          <Tile className="col-span-full sm:col-span-7 sm:row-span-1" delay={90}>
            <div className="h-full rounded-2xl border border-bronze/40 bg-obsidian-deep/60 p-5 md:p-6 flex flex-col justify-center gap-3">
              <span className="text-[10px] tracking-[0.3em] uppercase text-taupe">
                As Seen In
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {pressMentions.slice(1).map((mention) => (
                  <span
                    key={mention.outlet}
                    className="flex items-center gap-2 font-serif italic text-bone text-sm md:text-base"
                  >
                    <NewspaperIcon className="w-4 h-4 text-taupe" />
                    {mention.outlet}
                  </span>
                ))}
              </div>
            </div>
          </Tile>
        </div>

        {/* Reader submissions, live from SQLite */}
        {submittedReviews.length > 0 && (
          <div className="mt-10 md:mt-14">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-crimson" />
              <span className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                Fresh From Readers
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
              {submittedReviews.slice(0, 6).map((review) => (
                <div key={review.id} className="h-[190px]">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showAddReview && (
        <AddReviewModal
          onClose={() => setShowAddReview(false)}
          onSubmitted={(review) =>
            setSubmittedReviews((prev) => [review, ...prev])
          }
        />
      )}
    </section>
  );
}