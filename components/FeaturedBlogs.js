import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";

const FEATURED_COUNT = 3;

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatViews(views) {
  if (views >= 1000) {
    return `${(views / 1000).toFixed(views % 1000 >= 100 ? 1 : 0)}K`;
  }
  return String(views);
}

export default function FeaturedBlogs() {
  const featured = blogPosts.slice(0, FEATURED_COUNT);

  return (
    <section
      id="articles"
      className="relative w-full bg-obsidian-deep py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
    >
      {/* ambient glow, matches the rest of the page's radial treatment */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.22) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* section header */}
        <div className="flex items-end justify-between flex-wrap gap-3 mb-7 md:mb-10">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-3">
              ⚜ Blogs ⚜
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
              The Journal
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-bone hover:text-cream transition-colors duration-300 border-b border-bronze pb-1"
          >
            Read the Journal
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* ------- featured post cards ------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-6 md:gap-x-8 gap-y-8 md:gap-y-10">
          {featured.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-[2px] transition-transform duration-300 ease-out hover:-translate-y-1.5"
            >
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] ring-1 ring-bronze/50 transition-all duration-300 group-hover:ring-cream/50"
                style={{
                  boxShadow: "0 0 0 rgba(0,0,0,0)",
                }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  style={{ background: post.cover }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif italic text-cream/15 text-[3.5em] leading-none select-none">
                      {post.title.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-300 group-hover:bg-obsidian/10" />

                <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-obsidian/70 backdrop-blur-sm text-cream/90 ring-1 ring-cream/15 rounded-[1px]">
                  {post.tag}
                </span>

                {/* Views badge */}
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[9px] tracking-[0.15em] bg-obsidian/70 backdrop-blur-sm text-cream/90 ring-1 ring-cream/15 rounded-[1px]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="w-3 h-3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.4 12S5.5 5.5 12 5.5 21.6 12 21.6 12 18.5 18.5 12 18.5 2.4 12 2.4 12z"
                    />
                    <circle cx="12" cy="12" r="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {formatViews(post.views)}
                </span>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-taupe">
                  <span>{post.tag}</span>
                  <span className="w-1 h-1 rounded-full bg-bronze" />
                  <span>{formatDate(post.date)}</span>
                </div>
                <h3 className="mt-2 font-serif text-lg text-cream leading-snug transition-colors duration-300 group-hover:text-bone">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-bone/65 line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}