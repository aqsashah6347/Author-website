"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function BookCard({ book }) {
  const { addToCart } = useCart();
  const stock = book.stock ?? 0;
  const inStock = stock > 0;
  const lowStock = inStock && stock <= 5;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inStock) return;
    addToCart(book, 1);
  };

  return (
    <div className="group flex flex-col">
      <Link href={`/books/${book.slug}`} className="block">
        <div
          className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] ring-1 ring-bronze/50 transition-all duration-300 group-hover:ring-cream/50"
          style={{
            background: book.cover,
            boxShadow: "0 16px 32px rgba(0,0,0,0.4)",
          }}
        >
          <div className="absolute inset-[8px] border border-cream/20" />
          <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
            <span className="font-serif italic text-cream text-lg leading-snug">
              {book.title}
            </span>
          </div>

          {!inStock && (
            <span className="absolute top-3 left-3 px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-obsidian/90 text-taupe ring-1 ring-bronze/50 rounded-[1px]">
              Sold Out
            </span>
          )}
          {inStock && lowStock && (
            <span className="absolute top-3 left-3 px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-crimson/90 text-cream rounded-[1px]">
              Low Stock
            </span>
          )}

          {/* hover quick-add overlay */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-obsidian/90 backdrop-blur-sm p-3">
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!inStock}
              className="w-full px-3 py-2 text-[10px] tracking-[0.2em] uppercase bg-cream text-obsidian rounded-full hover:bg-bone transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {inStock ? "Quick Add" : "Sold Out"}
            </button>
          </div>
        </div>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/books/${book.slug}`}>
            <p className="font-serif text-base text-cream leading-snug truncate hover:underline underline-offset-4 decoration-bronze">
              {book.title}
            </p>
          </Link>
          <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-taupe truncate">
            {book.genre}
          </p>
        </div>
        <span className="shrink-0 font-serif text-sm text-cream">
          ${book.price.toFixed(2)}
        </span>
      </div>
    </div>
  );
}