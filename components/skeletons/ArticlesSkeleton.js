import Skeleton from "./Skeleton";

const SIDE_COUNT = 2;
const GRID_COUNT = 3;

export default function ArticlesSkeleton() {
  return (
    <section
      id="articles"
      className="relative w-full bg-obsidian-deep py-24 md:py-32 px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-14 md:mb-20">
          <div>
            <Skeleton className="h-2.5 w-20 mb-4" />
            <Skeleton className="h-9 md:h-12 w-48 md:w-72" />
          </div>
          <Skeleton className="h-2.5 w-16" />
        </div>

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-16 items-start">
          {/* featured */}
          <div>
            <Skeleton className="aspect-[16/10] w-full" rounded="rounded-[2px]" />
            <div className="mt-6">
              <Skeleton className="h-2.5 w-32" />
              <Skeleton className="h-8 md:h-10 w-4/5 mt-3" />
              <div className="mt-4 flex flex-col gap-2 max-w-[58ch]">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
              <Skeleton className="h-3 w-32 mt-5" />
            </div>
          </div>

          {/* side list */}
          <div className="flex flex-col divide-y divide-bronze/40">
            {Array.from({ length: SIDE_COUNT }).map((_, i) => (
              <div key={i} className="flex items-start gap-4 py-5 first:pt-0">
                <Skeleton
                  className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
                  rounded="rounded-[2px]"
                />
                <div className="min-w-0 flex-1 pt-1">
                  <Skeleton className="h-2 w-24" />
                  <Skeleton className="h-4 w-4/5 mt-2" />
                  <Skeleton className="h-3 w-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* grid */}
        <div className="mt-16 pt-16 border-t border-bronze/40 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {Array.from({ length: GRID_COUNT }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-[4/3] w-full" rounded="rounded-[2px]" />
              <div className="mt-5">
                <Skeleton className="h-2 w-24" />
                <Skeleton className="h-5 w-4/5 mt-2.5" />
                <Skeleton className="h-3 w-full mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}