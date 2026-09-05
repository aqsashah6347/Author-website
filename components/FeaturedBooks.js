"use client";

import { useEffect, useState } from "react";
import { fetchBooks } from "@/lib/apiClient";
import { useCart } from "@/context/CartContext";
import Editable from "@/components/Editable";

const META_FIELDS = [
  { key: "releaseDate", dbField: "release_date", label: "Release Date" },
  { key: "format", dbField: "format", label: "Format" },
  { key: "genre", dbField: "genre", label: "Genre" },
  { key: "isbn", dbField: "isbn", label: "ISBN" },
];

export default function FeaturedBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    let cancelled = false;
    fetchBooks()
      .then((data) => {
        if (!cancelled) setBooks(data);
      })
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

  const book = books[selectedIndex];

  function updateBookField(camelKey, newValue) {
    setBooks((prev) =>
      prev.map((b, i) => (i === selectedIndex ? { ...b, [camelKey]: newValue } : b))
    );
  }

  if (loading) {
    return (
      <section
        id="books"
        className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 flex items-center justify-center min-h-[300px]"
      >
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          Loading books…
        </p>
      </section>
    );
  }

  if (loadError || !book) {
    return (
      <section
        id="books"
        className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 flex items-center justify-center min-h-[300px] text-center"
      >
        <p className="text-sm text-crimson">
          {loadError
            ? `Couldn\u2019t load books (${loadError}).`
            : "No books yet."}
        </p>
      </section>
    );
  }

  return (
    <section
      id="books"
      className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between flex-wrap gap-3 mb-7 md:mb-10">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-3">
              ⚜ Library ⚜
            </span>

            <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
              Books By SA. Shah
            </h2>
          </div>

          <span className="text-[11px] tracking-[0.3em] uppercase text-taupe">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(books.length).padStart(2, "0")}
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-10 items-start">
          {/* Detail panel */}
          <div
            key={book.slug}
            className="animate-bookFade grid sm:grid-cols-[200px_1fr] gap-6 md:gap-8"
          >
            {/* Cover */}
            <div className="mx-auto sm:mx-0 w-[160px] sm:w-full">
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
              </div>
            </div>

            {/* Book information */}
            <div>
              <Editable
                as="span"
                value={book.genre}
                endpoint={`/api/books/${book.slug}`}
                field="genre"
                className="text-[11px] tracking-[0.3em] uppercase text-taupe"
                onSaved={(v) => updateBookField("genre", v)}
              />

              <Editable
                as="h3"
                value={book.title}
                endpoint={`/api/books/${book.slug}`}
                field="title"
                className="mt-2 font-serif text-2xl md:text-4xl text-cream leading-tight"
                onSaved={(v) => updateBookField("title", v)}
              />

              <p className="mt-1.5 text-xs tracking-[0.2em] uppercase text-taupe">
                By {book.author}
              </p>

              <Editable
                as="p"
                value={book.description}
                endpoint={`/api/books/${book.slug}`}
                field="description"
                multiline
                className="mt-4 text-sm md:text-[15px] leading-relaxed text-bone/80 max-w-[52ch]"
                onSaved={(v) => updateBookField("description", v)}
              />

              {/* Metadata */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-4 border-t border-bronze/40 pt-4">
                {META_FIELDS.map((field) => (
                  <div key={field.key}>
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-taupe">
                      {field.label}
                    </span>

                    <Editable
                      as="span"
                      value={book[field.key]}
                      endpoint={`/api/books/${book.slug}`}
                      field={field.dbField}
                      className="block mt-1 text-sm text-bone"
                      onSaved={(v) => updateBookField(field.key, v)}
                    />
                  </div>
                ))}
              </div>

              {/* Price + Buy */}
              <div className="mt-6 pt-5 border-t border-bronze/40 flex flex-wrap items-center gap-4 sm:gap-6">
                <span className="font-serif text-xl md:text-2xl text-cream">
                  ${book.price.toFixed(2)}
                </span>

                <button
                  type="button"
                  onClick={() => addToCart(book, 1)}
                  disabled={book.stock === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cream text-obsidian text-[11px] md:text-xs font-mono tracking-[0.15em] uppercase px-6 py-2.5 hover:bg-crimson hover:text-cream transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-cream disabled:hover:text-obsidian"
                >
                  {book.stock === 0 ? "Sold Out" : "Buy Now"}
                </button>
              </div>

              {/* Review */}
              <div className="mt-6 pt-5 border-t border-bronze/40 flex items-start gap-4">
                <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-bronze/60 font-serif italic text-cream text-sm">
                  {book.reviewer.charAt(0)}
                </span>

                <div>
                  <p className="text-sm italic text-bone/90 leading-relaxed">
                    &ldquo;
                    <Editable
                      as="span"
                      value={book.quote}
                      endpoint={`/api/books/${book.slug}`}
                      field="quote"
                      multiline
                      className="text-sm italic text-bone/90 leading-relaxed"
                      onSaved={(v) => updateBookField("quote", v)}
                    />
                    &rdquo;
                  </p>

                  <p className="mt-2 text-[11px] tracking-[0.15em] uppercase text-taupe">
                    <Editable
                      as="span"
                      value={book.reviewer}
                      endpoint={`/api/books/${book.slug}`}
                      field="reviewer"
                      onSaved={(v) => updateBookField("reviewer", v)}
                    />
                    {" — "}
                    <Editable
                      as="span"
                      value={book.reviewerTitle}
                      endpoint={`/api/books/${book.slug}`}
                      field="reviewer_title"
                      onSaved={(v) => updateBookField("reviewerTitle", v)}
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bibliography */}
          <div className="lg:sticky lg:top-24">
            <span className="block text-[11px] tracking-[0.3em] uppercase text-taupe mb-3">
              Full Bibliography
            </span>

            <div
              className="scrollbar-bronze list-fade-mask flex flex-col gap-1 max-h-[320px] sm:max-h-[480px] overflow-y-auto pr-2 -mr-2"
              role="listbox"
              aria-label="Select a book"
            >
              {books.map((item, index) => {
                const isSelected = index === selectedIndex;

                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(index)}
                    className={`group flex items-center gap-3 w-full text-left px-2.5 py-2.5 border-l-2 transition-all duration-300 ${
                      isSelected
                        ? "border-cream bg-bronze/20"
                        : "border-transparent hover:border-bronze hover:bg-bronze/10"
                    }`}
                  >
                    <span
                      className={`shrink-0 w-8 h-11 rounded-[1px] ring-1 transition-all duration-300 ${
                        isSelected
                          ? "ring-cream/70"
                          : "ring-bronze/50 group-hover:ring-taupe"
                      }`}
                      style={{ background: item.cover }}
                    />

                    <span className="min-w-0">
                      <span
                        className={`block font-serif text-sm leading-snug truncate transition-colors duration-300 ${
                          isSelected
                            ? "text-cream"
                            : "text-bone/80 group-hover:text-cream"
                        }`}
                      >
                        {item.title}
                      </span>

                      <span className="block mt-0.5 text-[10px] tracking-[0.15em] uppercase text-taupe truncate">
                        {item.genre}
                      </span>
                    </span>

                    {isSelected && (
                      <span className="ml-auto shrink-0 text-[9px] tracking-[0.25em] uppercase text-cream/80 hidden md:block">
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}