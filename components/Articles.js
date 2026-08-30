import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// small serif monogram used as the placeholder "image" for every post —
// swap the gradient div for a real <img>/<Image> once cover art exists
function PostCover({ post, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2px] ring-1 ring-bronze/50 ${className}`}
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
  );
}

export default function Articles() {
  const [featured, ...rest] = blogPosts;
  const sideList = rest.slice(0, 2);
  const gridPosts = rest.slice(2);

  return (
    <section
      id="articles"
      className="relative w-full bg-obsidian-deep py-12 md:py-16 px-4 md:px-6 overflow-hidden"
    >
      {/* ambient glow, matches Books/Landing radial treatment */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.22) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* section header — mirrors Books' header pattern */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 md:mb-10">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
              ⚜ Blogs ⚜
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
              The Journal
            </h2>
          </div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-taupe">
            {String(blogPosts.length).padStart(2, "0")} Entries
          </span>
        </div>

        {/* ------- featured post + side list ------- */}
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 lg:gap-10 items-start">
          {/* featured */}
          <Link href={`/blog/${featured.slug}`} className="group block">
            <PostCover post={featured} className="aspect-[16/10] w-full" />
            <div className="mt-6">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-taupe">
                <span>{featured.tag}</span>
                <span className="w-1 h-1 rounded-full bg-bronze" />
                <span>{formatDate(featured.date)}</span>
              </div>
              <h3 className="mt-3 font-serif italic text-2xl md:text-4xl text-cream leading-snug group-hover:text-bone transition-colors duration-300">
                {featured.title}
              </h3>
              <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-bone/75 max-w-[58ch]">
                {featured.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-bone group-hover:text-cream transition-colors duration-300 border-b border-bronze pb-1">
                Read the Entry
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>

          {/* side list */}
          <div className="flex flex-col divide-y divide-bronze/40">
            {sideList.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-start gap-4 py-5 first:pt-0"
              >
                <PostCover post={post} className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-taupe">
                    <span>{post.tag}</span>
                    <span className="w-1 h-1 rounded-full bg-bronze" />
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h4 className="mt-2 font-serif text-base sm:text-lg text-cream leading-snug line-clamp-2 group-hover:text-bone transition-colors duration-300">
                    {post.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-bone/60 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ------- remaining posts grid ------- */}
        {gridPosts.length > 0 && (
          <div className="mt-10 pt-10 border-t border-bronze/40 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
            {gridPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <PostCover post={post} className="aspect-[4/3] w-full" />
                <div className="mt-5">
                  <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-taupe">
                    <span>{post.tag}</span>
                    <span className="w-1 h-1 rounded-full bg-bronze" />
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h4 className="mt-2.5 font-serif text-lg text-cream leading-snug group-hover:text-bone transition-colors duration-300">
                    {post.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-bone/65 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}