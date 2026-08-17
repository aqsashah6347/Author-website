"use client";

import { useState } from "react";
import { books } from "@/data/books";

const META_FIELDS = [
  { key: "editor", label: "Editor" },
  { key: "releaseDate", label: "Release Date" },
  { key: "format", label: "Format" },
  { key: "features", label: "Features" },
  { key: "genre", label: "Genre" },
  { key: "isbn", label: "ISBN" },
];

export default function Books() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const book = books[selectedIndex];

  return (
    <section
      id="books"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* ambient glow, matches Landing's radial treatment */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, rgba(61,55,50,0.25) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* section header */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-14 md:mb-20">
          <div>
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
              ⚜ Library ⚜
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl text-cream leading-tight">
              The Collected Works
            </h2>
          </div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-taupe">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(books.length).padStart(2, "0")}
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
          {/* ------- detail panel ------- */}
          <div
            key={book.slug}
            className="animate-bookFade grid sm:grid-cols-[240px_1fr] gap-8 md:gap-12"
          >
            {/* cover */}
            <div className="mx-auto sm:mx-0 w-[200px] sm:w-full">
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
              <p className="mt-3 text-center sm:text-left text-[10px] tracking-[0.2em] uppercase text-taupe">
                Cover Illustration
              </p>
            </div>

            {/* info */}
            <div>
              <span className="text-[11px] tracking-[0.3em] uppercase text-taupe">
                {book.genre}
              </span>
              <h3 className="mt-2 font-serif text-3xl md:text-4xl text-cream leading-tight">
                {book.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.2em] uppercase text-taupe">
                By {book.author}
              </p>

              <p className="mt-6 text-sm md:text-[15px] leading-relaxed text-bone/80 max-w-[52ch]">
                {book.description}
              </p>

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

          {/* ------- bibliography list ------- */}
          <div className="lg:sticky lg:top-28">
            <span className="block text-[11px] tracking-[0.3em] uppercase text-taupe mb-4">
              Full Bibliography
            </span>
            <div
              className="scrollbar-bronze list-fade-mask flex flex-col gap-1 max-h-[420px] sm:max-h-[560px] overflow-y-auto pr-3 -mr-3"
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
                    className={`group flex items-center gap-4 w-full text-left px-3 py-3 border-l-2 transition-all duration-300 ${
                      isSelected
                        ? "border-cream bg-bronze/20"
                        : "border-transparent hover:border-bronze hover:bg-bronze/10"
                    }`}
                  >
                    <span
                      className={`shrink-0 w-9 h-12 rounded-[1px] ring-1 transition-all duration-300 ${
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