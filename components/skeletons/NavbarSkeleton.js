import Skeleton from "./Skeleton";

const LINK_WIDTHS = ["w-10", "w-14", "w-12", "w-14", "w-14"];

export default function NavbarSkeleton() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 py-7 bg-transparent border-b border-transparent">
      <nav className="w-full flex items-center gap-4 px-4 md:px-6 lg:px-8">
        {/* Left corner: Shop + Cart */}
        <div className="flex items-center gap-2.5 md:gap-3 flex-shrink-0">
          <Skeleton className="h-7 w-14 md:h-8 md:w-16" rounded="rounded-full" />
          <Skeleton className="h-8 w-8" rounded="rounded-full" />
        </div>

        {/* Brand */}
        <Skeleton className="h-5 w-24 md:h-6 md:w-36 flex-shrink-0" />

        {/* Expanding links (desktop only) */}
        <ul className="hidden md:flex flex-1 items-center justify-end gap-6 lg:gap-10">
          {LINK_WIDTHS.map((w, i) => (
            <li key={i}>
              <Skeleton className={`h-3 ${w}`} />
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <Skeleton className="md:hidden ml-auto h-8 w-8" />
      </nav>
    </header>
  );
}