import Link from "next/link";
import { posters } from "@/data/posters";

const FEATURED_COUNT = 3;

export default function FeaturedPosters() {
  const featured = posters.slice(0, FEATURED_COUNT);

  return (
    <section
      id="posters"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* ambient glow, matches the rest of the page's radial treatment */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* section header */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10 md:mb-12">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
              ⚜ Gallery ⚜
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
              The Poster Wall
            </h2>
          </div>
          <Link
            href="/posters"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-bone hover:text-cream transition-colors duration-300 border-b border-bronze pb-1"
          >
            View Full Gallery
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* ------- featured poster cards ------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {featured.map((poster) => (
            <Link key={poster.slug} href="/posters" className="group block">
              <div
                className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] ring-1 ring-bronze/50"
                style={{ background: poster.art, boxShadow: "0 20px 40px rgba(0,0,0,0.45)" }}
              >
                <div className="absolute inset-[8px] border border-cream/15" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-deep/60 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-obsidian/70 backdrop-blur-sm text-cream/90 ring-1 ring-cream/15 rounded-[1px]">
                  {poster.category}
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-lg text-cream leading-snug group-hover:text-bone transition-colors duration-300">
                  {poster.title}
                </h3>
                <p className="mt-1.5 text-xs text-bone/60 leading-snug">{poster.subtitle}</p>
                <div className="mt-2.5 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-taupe">
                  <span>{poster.edition}</span>
                  <span className="w-1 h-1 rounded-full bg-bronze" />
                  <span>{poster.year}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}