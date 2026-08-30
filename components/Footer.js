export default function Footer() {
  return (
    <footer className="w-full">
      <div className="relative overflow-hidden rounded-t-2xl sm:rounded-t-[2rem] lg:rounded-t-[2.5rem] bg-bronze">

        <div
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 sm:w-64 sm:h-64 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--color-crimson)" }}
        />

        <div className="relative px-5 sm:px-10 lg:px-16 py-8 sm:py-10 lg:py-12">

          {/* Top row: brand + nav + newsletter */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">

            <span className="font-serif text-2xl sm:text-3xl text-cream shrink-0">
              S. A. Shah
            </span>

            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-base text-cream/80">
              <li><a href="/books" className="hover:text-white transition-colors">Books</a></li>
              <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="/posters" className="hover:text-white transition-colors">Posters</a></li>
              <li><a href="/reviews" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="mailto:hello@sashah.com" className="hover:text-white transition-colors">hello@sashah.com</a></li>
            </ul>

            <form className="flex w-full sm:w-auto items-center gap-2 rounded-full bg-obsidian/40 border border-cream/15 p-1.5">
              <input
                type="email"
                placeholder="Your email"
                className="w-full sm:w-52 bg-transparent px-4 py-2 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-cream text-obsidian text-xs font-mono tracking-[0.1em] uppercase px-5 py-2 hover:bg-crimson hover:text-cream transition-colors duration-300"
              >
                Join
              </button>
            </form>
          </div>

          {/* Bottom row: copyright + socials + legal */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-7 pt-5 border-t border-cream/15">
            <p className="font-mono text-xs tracking-[0.15em] uppercase text-cream/50 order-1 sm:order-none">
              © 2026 S. A. Shah
            </p>

            <div className="flex items-center gap-6 order-2 sm:order-none">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-cream/80 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-cream/80 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6">
                  <path d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V11H8v3h2.5v6h3v-6H16l.5-3h-3V9.5c0-.28.22-.5.5-.5z" />
                </svg>
              </a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer" aria-label="Behance" className="text-cream/80 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6">
                  <path d="M2 7h6a2.5 2.5 0 010 5H2z" />
                  <path d="M2 12h6.5a2.75 2.75 0 010 5.5H2z" />
                  <path d="M14.5 15.5c.6.66 1.4 1 2.5 1 1.7 0 2.8-.9 3-2h-2c-.15.45-.55.75-1.1.75-.95 0-1.5-.55-1.6-1.5h4.75c.05-2.5-1.15-4.25-3.15-4.25-2 0-3.4 1.5-3.4 3.5 0 .6.1 1.1.3 1.5z" />
                  <path d="M14 9h4" />
                </svg>
              </a>
            </div>

            <p className="font-mono text-xs tracking-[0.15em] uppercase text-cream/50 order-3 sm:order-none">
              <a href="/privacy" className="hover:text-cream transition-colors">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}