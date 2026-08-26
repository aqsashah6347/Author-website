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

export default function FeaturedBlogs() {
  const featured = blogPosts.slice(0, FEATURED_COUNT);

  return (
    <section
      id="articles"
      className="relative w-full bg-obsidian-deep py-24 md:py-32 px-6 overflow-hidden"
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
        <div className="flex items-end justify-between flex-wrap gap-4 mb-14 md:mb-20">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featured.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] ring-1 ring-bronze/50"
                style={{ background: post.cover }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif italic text-cream/15 text-[3.5em] leading-none select-none">
                    {post.title.charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-obsidian/70 backdrop-blur-sm text-cream/90 ring-1 ring-cream/15 rounded-[1px]">
                  {post.tag}
                </span>
              </div>
              <div className="mt-5">
                <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-taupe">
                  <span>{post.tag}</span>
                  <span className="w-1 h-1 rounded-full bg-bronze" />
                  <span>{formatDate(post.date)}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-lg text-cream leading-snug group-hover:text-bone transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-bone/65 line-clamp-2">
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