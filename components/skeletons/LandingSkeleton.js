import Skeleton from "./Skeleton";

export default function LandingSkeleton() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-obsidian px-6 py-28 md:py-36"
    >
      <div className="hero-grid relative z-10 mx-auto w-full max-w-6xl">
        {/* Left side */}
        <div className="hero-left w-full">
          <Skeleton className="h-3 w-40 mb-7" />
          <Skeleton className="h-14 md:h-20 w-4/5 max-w-md mb-5" />
          <div className="flex flex-col gap-2 w-full max-w-md mb-8">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <div className="hero-actions">
            <Skeleton className="h-11 w-36" />
            <Skeleton className="h-11 w-36" />
          </div>
        </div>

        {/* Right side - portrait */}
        <div className="hero-right w-full">
          <div className="hero-portrait-frame">
            <Skeleton
              className="hero-portrait-panel w-full"
              rounded="rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Scroll to explore */}
      <div className="hero-scroll-indicator" style={{ position: "absolute" }}>
        <Skeleton className="h-2.5 w-24" />
        <Skeleton className="h-8 w-5" rounded="rounded-full" />
      </div>
    </section>
  );
}