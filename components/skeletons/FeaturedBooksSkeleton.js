import Skeleton from "./Skeleton";

const META_COUNT = 4;
const LIST_COUNT = 4;

export default function FeaturedBooksSkeleton() {
  return (
    <section
      id="books"
      className="relative w-full bg-obsidian py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1280px] mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between flex-wrap gap-3 mb-7 md:mb-10">
          <div>
            <Skeleton className="h-2.5 w-20 mb-3" />
            <Skeleton className="h-9 md:h-12 w-56 md:w-80" />
          </div>
          <Skeleton className="h-2.5 w-14" />
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-10 items-start">
          {/* Detail panel */}
          <div className="grid sm:grid-cols-[200px_1fr] gap-6 md:gap-8">
            {/* Cover */}
            <div className="mx-auto sm:mx-0 w-[160px] sm:w-full">
              <Skeleton className="aspect-[2/3] w-full" rounded="rounded-[2px]" />
            </div>

            {/* Book information */}
            <div>
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="h-8 md:h-10 w-3/4 mt-3" />
              <Skeleton className="h-2.5 w-32 mt-3" />

              <div className="mt-4 flex flex-col gap-2 max-w-[52ch]">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>

              {/* Metadata */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-4 border-t border-bronze/40 pt-4">
                {Array.from({ length: META_COUNT }).map((_, i) => (
                  <div key={i}>
                    <Skeleton className="h-2.5 w-14" />
                    <Skeleton className="h-3 w-20 mt-1.5" />
                  </div>
                ))}
              </div>

              {/* Price + Buy */}
              <div className="mt-6 pt-5 border-t border-bronze/40 flex items-center gap-4 sm:gap-6">
                <Skeleton className="h-7 w-16" />
                <Skeleton className="h-9 w-28" rounded="rounded-full" />
              </div>

              {/* Review */}
              <div className="mt-6 pt-5 border-t border-bronze/40 flex items-start gap-4">
                <Skeleton className="w-9 h-9 shrink-0" rounded="rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3 mt-2" />
                  <Skeleton className="h-2.5 w-32 mt-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Bibliography */}
          <div>
            <Skeleton className="h-2.5 w-28 mb-3" />
            <div className="flex flex-col gap-1">
              {Array.from({ length: LIST_COUNT }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-2.5 py-2.5">
                  <Skeleton className="w-8 h-11 shrink-0" rounded="rounded-[1px]" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="h-2.5 w-1/2 mt-1.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}