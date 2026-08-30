import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  const title =
    post?.title ??
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  return (
    <main className="min-h-screen bg-obsidian text-bone px-6 py-28 md:py-36">
      {/* Back to the Journal — pinned to the top-left corner of the page */}
      <Link
        href="/blog"
        className="fixed top-5 left-5 md:top-7 md:left-7 z-50 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-bone hover:text-cream transition-colors duration-300 bg-obsidian/70 backdrop-blur-sm px-3.5 py-2 rounded-full ring-1 ring-bronze/50"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
        Back to the Journal
      </Link>

      <div className="w-full max-w-[720px] mx-auto">
        <div className="text-center">
          <span className="block text-[10px] tracking-[0.35em] uppercase text-taupe mb-5">
            {post?.tag ?? "From the Journal"}
          </span>
          <h1 className="font-serif italic text-4xl md:text-5xl text-cream leading-tight">
            {title}
          </h1>
          {post && (
            <p className="mt-4 text-xs tracking-[0.2em] uppercase text-taupe">
              {formatDate(post.date)}
            </p>
          )}
        </div>

        {post && (
          <div
            className="mt-12 aspect-[16/9] w-full rounded-[2px] ring-1 ring-bronze/50 relative overflow-hidden"
            style={{ background: post.cover }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif italic text-cream/15 text-[6em] leading-none select-none">
                {post.title.charAt(0)}
              </span>
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-col gap-6 max-w-[62ch] mx-auto">
          {(post?.content ?? [
            "This post is a placeholder. Replace this page with the full article content once it's ready.",
          ]).map((paragraph, i) => (
            <p key={i} className="text-sm md:text-[15px] leading-relaxed text-bone/80">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}