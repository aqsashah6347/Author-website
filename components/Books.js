"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchBooks } from "@/lib/apiClient";
import BookCard from "@/components/BookCard";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "title", label: "Title: A–Z" },
];

const PRICE_RANGES = [
  { label: "All Prices", min: null, max: null },
  { label: "Under $10", min: 0, max: 10 },
  { label: "$10 – $25", min: 10, max: 25 },
  { label: "$25 – $50", min: 25, max: 50 },
  { label: "$50+", min: 50, max: null },
];

function sortBooks(list, sort) {
  const sorted = [...list];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));

    case "price-desc":
      return sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));

    case "title":
      return sorted.sort((a, b) =>
        (a.title ?? "").localeCompare(b.title ?? "")
      );

    default:
      return sorted;
  }
}

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [sort, setSort] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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

  const genres = useMemo(() => {
    return [...new Set(books.map((book) => book.genre).filter(Boolean))];
  }, [books]);

  const displayedBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    const priceRange = PRICE_RANGES[selectedPriceRange];

    const filtered = books.filter((book) => {
      const searchableText = [
        book.title,
        book.author,
        book.genre,
        book.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      const matchesGenre =
        selectedGenres.length === 0 ||
        selectedGenres.includes(book.genre);

      const price = book.price ?? 0;

      const matchesPrice =
        (priceRange.min === null || price >= priceRange.min) &&
        (priceRange.max === null || price < priceRange.max);

      return matchesSearch && matchesGenre && matchesPrice;
    });

    return sortBooks(filtered, sort);
  }, [books, search, selectedGenres, selectedPriceRange, sort]);

  const toggleGenre = (genre) => {
    setSelectedGenres((current) =>
      current.includes(genre)
        ? current.filter((item) => item !== genre)
        : [...current, genre]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedGenres([]);
    setSelectedPriceRange(0);
    setSort("featured");
  };

  const hasActiveFilters =
    search ||
    selectedGenres.length > 0 ||
    selectedPriceRange !== 0;

  const Filters = () => (
    <div>
      <div className="flex items-center justify-between pb-5 border-b border-bronze/40">
        <h2 className="font-serif text-xl text-cream">Filters</h2>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-[9px] tracking-[0.18em] uppercase text-taupe hover:text-cream transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Genre */}
      <div className="py-6 border-b border-bronze/30">
        <h3 className="text-[10px] tracking-[0.25em] uppercase text-cream mb-4">
          Genre
        </h3>

        <div className="space-y-3">
          {genres.map((genre) => {
            const isChecked = selectedGenres.includes(genre);

            return (
              <label
                key={genre}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleGenre(genre)}
                  className="sr-only"
                />

                <span
                  className={`flex items-center justify-center w-4 h-4 border transition-colors ${
                    isChecked
                      ? "bg-cream border-cream"
                      : "border-bronze/60 group-hover:border-cream/70"
                  }`}
                >
                  {isChecked && (
                    <span className="text-[10px] text-obsidian">✓</span>
                  )}
                </span>

                <span
                  className={`text-xs transition-colors ${
                    isChecked
                      ? "text-cream"
                      : "text-taupe group-hover:text-bone"
                  }`}
                >
                  {genre}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="py-6 border-b border-bronze/30">
        <h3 className="text-[10px] tracking-[0.25em] uppercase text-cream mb-4">
          Price
        </h3>

        <div className="space-y-3">
          {PRICE_RANGES.map((range, index) => {
            const isSelected = selectedPriceRange === index;

            return (
              <label
                key={range.label}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="price-range"
                  checked={isSelected}
                  onChange={() => setSelectedPriceRange(index)}
                  className="sr-only"
                />

                <span
                  className={`flex items-center justify-center w-4 h-4 rounded-full border transition-colors ${
                    isSelected
                      ? "border-cream"
                      : "border-bronze/60 group-hover:border-cream/70"
                  }`}
                >
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-cream" />
                  )}
                </span>

                <span
                  className={`text-xs transition-colors ${
                    isSelected
                      ? "text-cream"
                      : "text-taupe group-hover:text-bone"
                  }`}
                >
                  {range.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <main className="relative min-h-[60vh] w-full bg-obsidian flex items-center justify-center">
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          Loading books…
        </p>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="relative min-h-[60vh] w-full bg-obsidian flex items-center justify-center px-6 text-center">
        <p className="text-sm text-crimson">
          Couldn&rsquo;t load the shop right now ({loadError}).
        </p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full bg-obsidian overflow-hidden">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(55% 25% at 50% 0%, rgba(61,55,50,0.22) 0%, rgba(20,18,16,0) 70%)",
        }}
      />

      {/* Reduced top padding so content sits closer to navbar */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-6 pb-24 md:pt-8 md:pb-32">

        {/* SHOP HEADER + SEARCH */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-cream tracking-wide shrink-0">
            Shop
          </h1>

          {/* Search on the right */}
          <div className="relative w-full md:max-w-[500px]">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-taupe">
              ⌕
            </span>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books or genres..."
              className="w-full bg-black/20 border border-bronze/50 pl-12 pr-16 py-3.5 text-sm text-cream placeholder:text-taupe/60 outline-none focus:border-cream/70 transition-colors"
              aria-label="Search books"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[9px] tracking-[0.15em] uppercase text-taupe hover:text-cream transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </header>

        {/* MOBILE FILTER BUTTON */}
        <div className="lg:hidden flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="flex items-center gap-3 px-5 py-3 border border-bronze/60 text-[10px] tracking-[0.2em] uppercase text-cream"
          >
            ☰ Filters

            {(selectedGenres.length > 0 ||
              selectedPriceRange !== 0) && (
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-crimson text-[8px] text-cream">
                {selectedGenres.length +
                  (selectedPriceRange !== 0 ? 1 : 0)}
              </span>
            )}
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-obsidian border border-bronze/50 px-3 py-3 text-xs text-bone outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-obsidian"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* MOBILE FILTERS */}
        {mobileFiltersOpen && (
          <div className="lg:hidden mb-8 p-5 border border-bronze/40 bg-black/10">
            <Filters />
          </div>
        )}

        {/* STORE LAYOUT */}
        <div className="grid lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] gap-10 lg:gap-14">

          {/* DESKTOP SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <Filters />
            </div>
          </aside>

          {/* BOOK GRID */}
          <section className="min-w-0">
            <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-bronze/40">
              <p className="text-[10px] tracking-[0.2em] uppercase text-taupe">
                Showing {displayedBooks.length} of {books.length} books
              </p>

              <div className="hidden lg:flex items-center gap-3">
                <span className="text-[10px] tracking-[0.18em] uppercase text-taupe">
                  Sort by
                </span>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-transparent border-b border-bronze/50 px-2 py-2 text-xs text-bone outline-none focus:border-cream/60 cursor-pointer"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      className="bg-obsidian text-bone"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* ACTIVE FILTERS */}
            {(selectedGenres.length > 0 ||
              selectedPriceRange !== 0) && (
              <div className="flex flex-wrap gap-2 mb-7">
                {selectedGenres.map((genre) => (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => toggleGenre(genre)}
                    className="px-3 py-1.5 text-[9px] tracking-[0.12em] uppercase border border-bronze/50 text-bone hover:border-cream transition-colors"
                  >
                    {genre} ×
                  </button>
                ))}

                {selectedPriceRange !== 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedPriceRange(0)}
                    className="px-3 py-1.5 text-[9px] tracking-[0.12em] uppercase border border-bronze/50 text-bone hover:border-cream transition-colors"
                  >
                    {PRICE_RANGES[selectedPriceRange].label} ×
                  </button>
                )}
              </div>
            )}

            {/* PRODUCTS */}
            {displayedBooks.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-10 md:gap-y-14">
                {displayedBooks.map((book) => (
                  <BookCard key={book.slug} book={book} />
                ))}
              </div>
            ) : (
              <div className="border border-bronze/40 py-24 px-6 text-center">
                <p className="font-serif italic text-3xl text-cream">
                  No books found.
                </p>

                <p className="mt-3 text-sm text-bone/60">
                  We couldn&rsquo;t find anything matching your selection.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-7 px-6 py-3 border border-bronze/60 text-[10px] tracking-[0.2em] uppercase text-cream hover:bg-cream hover:text-obsidian transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}