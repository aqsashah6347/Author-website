import Skeleton from "./Skeleton";

const LINK_WIDTHS = ["w-10", "w-14", "w-12", "w-14"];

export default function NavbarSkeleton() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 py-7 bg-transparent border-b border-transparent">
      <nav className="w-full flex items-center justify-between px-4 md:px-6 lg:px-8">
        <Skeleton className="h-5 w-24 md:h-6 md:w-36" />
        <ul className="flex items-center gap-3 md:gap-5">
          {LINK_WIDTHS.map((w, i) => (
            <li key={i}>
              <Skeleton className={`h-3 ${w}`} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}