import Link from "next/link";
import { posters } from "@/data/posters";

const FEATURED_COUNT = 3;

export default function FeaturedPosters() {
  const featured = posters.slice(0, FEATURED_COUNT);

  return (
    <section
      id="posters"
      className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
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
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6 md:mb-8">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-3">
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-6 md:gap-x-8 gap-y-8 md:gap-y-10">
          {featured.map((poster) => (
            <Link
              key={poster.slug}
              href="/posters"
              className="group block rounded-[2px] transition-transform duration-300 ease-out hover:-translate-y-1.5"
            >
              <div
                className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] ring-1 ring-bronze/50 transition-all duration-300 group-hover:ring-cream/50"
                style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.45)" }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  style={{ background: poster.art }}
                />
                <div className="absolute inset-[8px] border border-cream/15" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-deep/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-300 group-hover:bg-obsidian/10" />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-obsidian/70 backdrop-blur-sm text-cream/90 ring-1 ring-cream/15 rounded-[1px]">
                  {poster.category}
                </span>
              </div>
              <div className="mt-3.5">
                <h3 className="font-serif text-lg text-cream leading-snug transition-colors duration-300 group-hover:text-bone">
                  {poster.title}
                </h3>
                <p className="mt-1.5 text-xs text-bone/60 leading-snug">{poster.subtitle}</p>
                <div className="mt-2 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-taupe">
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