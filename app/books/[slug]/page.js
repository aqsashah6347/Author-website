"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { books } from "@/data/books";
import { useCart } from "@/context/CartContext";

const META_FIELDS = [
  { key: "editor", label: "Editor" },
  { key: "releaseDate", label: "Release Date" },
  { key: "format", label: "Format" },
  { key: "features", label: "Features" },
  { key: "genre", label: "Genre" },
  { key: "isbn", label: "ISBN" },
];

const RELATED_COUNT = 4;

export default function BookDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const book = books.find((b) => b.slug === slug);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [slug]);

  if (!book) {
    return (
      <>
        <Navbar />
        <main className="pt-32 pb-24 px-6 min-h-[70vh] flex items-center">
          <div className="max-w-[560px] mx-auto text-center">
            <h1 className="font-serif italic text-3xl text-cream mb-4">
              Title not found
            </h1>
            <p className="text-sm text-bone/70 mb-8">
              We couldn&rsquo;t find that book in the library.
            </p>
            <Link
              href="/books"
              className="inline-flex px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300"
            >
              Browse Books
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const stock = book.stock ?? 0;
  const inStock = stock > 0;
  const lowStock = inStock && stock <= 5;

  const relatedBooks = books
    .filter((b) => b.slug !== book.slug)
    .slice(0, RELATED_COUNT);

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(book, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (!inStock) return;
    addToCart(book, quantity);
    router.push("/checkout");
  };

  return (
    <>
      <Navbar />
      <main className="relative w-full bg-obsidian pt-32 pb-24 px-6 overflow-hidden">
        {/* ambient glow, matches the rest of the site's radial treatment */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
          }}
        />

        <div className="relative z-10 max-w-[1100px] mx-auto">
          {/* breadcrumb */}
          <nav className="mb-10 text-[11px] tracking-[0.2em] uppercase text-taupe">
            <Link
              href="/books"
              className="hover:text-cream transition-colors duration-300"
            >
              Books
            </Link>
            <span className="mx-2">/</span>
            <span className="text-bone">{book.title}</span>
          </nav>

          <div className="grid sm:grid-cols-[300px_1fr] gap-10 md:gap-16">
            {/* cover */}
            <div className="mx-auto sm:mx-0 w-[220px] sm:w-full">
              <div
                className="relative aspect-[2/3] rounded-[2px] ring-1 ring-bronze/50 overflow-hidden"
                style={{
                  background: book.cover,
                  boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
                }}
              >
                <div className="absolute inset-[10px] border border-cream/25" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="font-serif italic text-cream text-xl leading-snug">
                    {book.title}
                  </span>
                  <span className="mt-3 text-[9px] tracking-[0.3em] uppercase text-cream/70">
                    {book.author}
                  </span>
                </div>
                {!inStock && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-obsidian/90 text-taupe ring-1 ring-bronze/50 rounded-[1px]">
                    Sold Out
                  </span>
                )}
              </div>
              <p className="mt-3 text-center sm:text-left text-[10px] tracking-[0.2em] uppercase text-taupe">
                Cover Illustration
              </p>
            </div>

            {/* info */}
            <div>
              <span className="text-[11px] tracking-[0.3em] uppercase text-taupe">
                {book.genre}
              </span>
              <h1 className="mt-2 font-serif text-3xl md:text-4xl text-cream leading-tight">
                {book.title}
              </h1>
              <p className="mt-2 text-xs tracking-[0.2em] uppercase text-taupe">
                By {book.author}
              </p>

              <p className="mt-6 text-sm md:text-[15px] leading-relaxed text-bone/80 max-w-[58ch]">
                {book.description}
              </p>

              {/* price + stock */}
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-bronze/40 pt-6">
                <span className="font-serif text-2xl md:text-3xl text-cream">
                  ${book.price.toFixed(2)}
                </span>
                <span
                  className={`text-[10px] tracking-[0.2em] uppercase ${
                    !inStock
                      ? "text-taupe"
                      : lowStock
                      ? "text-crimson"
                      : "text-taupe"
                  }`}
                >
                  {!inStock
                    ? "Out of Stock"
                    : lowStock
                    ? `Only ${stock} left`
                    : "In Stock"}
                </span>
              </div>

              {/* quantity + purchase actions */}
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3 ring-1 ring-bronze/50 rounded-full px-3 py-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={!inStock || quantity <= 1}
                    className="w-5 h-5 flex items-center justify-center text-bone hover:text-cream disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="text-sm text-bone w-5 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(stock || 1, q + 1))
                    }
                    disabled={!inStock || quantity >= stock}
                    className="w-5 h-5 flex items-center justify-center text-bone hover:text-cream disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!inStock}
                  className="px-6 py-3 text-xs tracking-[0.2em] uppercase ring-1 ring-bronze/60 text-bone rounded-full hover:ring-cream/60 hover:text-cream transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:ring-bronze/60 disabled:hover:text-bone"
                >
                  {justAdded ? "Added ✓" : "Add to Cart"}
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!inStock}
                  className="px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-crimson"
                >
                  Buy Now
                </button>
              </div>

              {/* meta grid */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 border-t border-bronze/40 pt-6">
                {META_FIELDS.map((field) => (
                  <div key={field.key}>
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-taupe">
                      {field.label}
                    </span>
                    <span className="block mt-1 text-sm text-bone">
                      {book[field.key]}
                    </span>
                  </div>
                ))}
              </div>

              {/* reviewer */}
              <div className="mt-8 pt-6 border-t border-bronze/40 flex items-start gap-4">
                <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-bronze/60 font-serif italic text-cream text-sm">
                  {book.reviewer.charAt(0)}
                </span>
                <div>
                  <p className="text-sm italic text-bone/90 leading-relaxed">
                    &ldquo;{book.quote}&rdquo;
                  </p>
                  <p className="mt-2 text-[11px] tracking-[0.15em] uppercase text-taupe">
                    {book.reviewer} — {book.reviewerTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* related titles */}
          {relatedBooks.length > 0 && (
            <div className="mt-24 pt-12 border-t border-bronze/40">
              <span className="block text-[11px] tracking-[0.3em] uppercase text-taupe mb-6">
                You Might Also Like
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10">
                {relatedBooks.map((related) => (
                  <BookCard key={related.slug} book={related} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}