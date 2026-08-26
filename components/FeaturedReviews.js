import Link from "next/link";

export default function FeaturedReviews() {
  return (
    <section
      id="reviews"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
          ⚜ Praise ⚜
        </span>
        <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
          Reviews
        </h2>
        <span className="text-5xl mt-8 mb-2">🐱</span>
        <p className="text-sm text-taupe">Coming Soon</p>
        <Link
          href="/reviews"
          className="mt-6 text-xs tracking-[0.2em] uppercase text-bone hover:text-cream transition-colors duration-300 border-b border-bronze pb-1"
        >
          Visit Reviews
        </Link>
      </div>
    </section>
  );
}