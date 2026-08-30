import Skeleton from "./Skeleton";

const SPANS = [
  "sm:col-span-7 sm:row-span-2",
  "sm:col-span-5 sm:row-span-1",
  "sm:col-span-5 sm:row-span-1",
  "sm:col-span-4 sm:row-span-2",
  "sm:col-span-4 sm:row-span-1",
  "sm:col-span-4 sm:row-span-1",
];

const TAB_WIDTHS = ["w-28", "w-40", "w-36"];

export default function FeaturedReviewsSkeleton() {
  return (
    <section
      id="reviews"
      className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-10">
          <Skeleton className="h-2.5 w-32 mb-3" />
          <Skeleton className="h-9 md:h-12 w-64 md:w-96" />

          {/* Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {TAB_WIDTHS.map((w, i) => (
              <Skeleton key={i} className={`h-8 ${w}`} rounded="rounded-full" />
            ))}
          </div>
        </div>

        {/* Review card masonry */}
        <div className="grid grid-cols-1 sm:grid-cols-12 sm:auto-rows-[110px] gap-4 md:gap-5">
          {SPANS.map((span, i) => (
            <div
              key={i}
              className={`col-span-full ${span} rounded-2xl border border-bronze/30 p-6 flex flex-col justify-between`}
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Skeleton key={s} className="w-3.5 h-3.5" rounded="rounded-sm" />
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
              <Skeleton className="h-2.5 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}