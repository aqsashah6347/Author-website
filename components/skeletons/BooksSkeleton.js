import Skeleton from "./Skeleton";

const META_COUNT = 6;
const BIB_COUNT = 6;

export default function BooksSkeleton() {
  return (
    <section
      id="books"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-14 md:mb-20">
          <div>
            <Skeleton className="h-2.5 w-20 mb-4" />
            <Skeleton className="h-9 md:h-12 w-56 md:w-80" />
          </div>
          <Skeleton className="h-2.5 w-14" />
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
          <div className="grid sm:grid-cols-[240px_1fr] gap-8 md:gap-12">
            <div className="mx-auto sm:mx-0 w-[200px] sm:w-full">
              <Skeleton className="aspect-[2/3] w-full" rounded="rounded-[2px]" />
              <Skeleton className="h-2 w-28 mt-3 mx-auto sm:mx-0" />
            </div>

            <div>
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="h-8 md:h-10 w-4/5 mt-3" />
              <Skeleton className="h-2.5 w-32 mt-3" />

              <div className="mt-6 flex flex-col gap-2 max-w-[52ch]">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-11/12" />
                <Skeleton className="h-3 w-2/3" />
              </div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 border-t border-bronze/40 pt-6">
                {Array.from({ length: META_COUNT }).map((_, i) => (
                  <div key={i}>
                    <Skeleton className="h-2 w-16 mb-2" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-bronze/40 flex items-start gap-4">
                <Skeleton className="w-9 h-9 shrink-0" rounded="rounded-full" />
                <div className="flex-1 pt-1">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3 mt-2" />
                  <Skeleton className="h-2.5 w-40 mt-3" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <Skeleton className="h-2.5 w-28 mb-4" />
            <div className="flex flex-col gap-1">
              {Array.from({ length: BIB_COUNT }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 px-3 py-3">
                  <Skeleton className="w-9 h-12 shrink-0" rounded="rounded-[1px]" />
                  <div className="min-w-0 flex-1">
                    <Skeleton className="h-3 w-4/5" />
                    <Skeleton className="h-2 w-1/3 mt-2" />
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