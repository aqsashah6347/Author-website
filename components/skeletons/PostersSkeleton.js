import Skeleton from "./Skeleton";

const CARD_COUNT = 5;
const PILL_COUNT = 5;

export default function PostersSkeleton() {
  return (
    <section
      id="posters"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* header */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10 md:mb-12">
          <div>
            <Skeleton className="h-2.5 w-20 mb-4" />
            <Skeleton className="h-9 md:h-12 w-56 md:w-80" />
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <Skeleton className="w-9 h-9 md:w-10 md:h-10" rounded="rounded-full" />
            <Skeleton className="w-9 h-9 md:w-10 md:h-10" rounded="rounded-full" />
          </div>
        </div>

        {/* filter pills */}
        <div className="flex items-center gap-2.5 mb-10 md:mb-12">
          {Array.from({ length: PILL_COUNT }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-20 md:w-24" rounded="rounded-full" />
          ))}
        </div>

        {/* poster row */}
        <div className="flex gap-6 md:gap-8 overflow-hidden">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <div key={i} className="shrink-0 w-[168px] sm:w-[200px] md:w-[220px]">
              <Skeleton className="aspect-[2/3] w-full" rounded="rounded-[2px]" />
              <div className="mt-4">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-3/5 mt-2" />
                <Skeleton className="h-2.5 w-1/2 mt-2.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}