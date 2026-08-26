import Skeleton from "./Skeleton";

const CARD_COUNT = 8;

export default function BooksSkeleton() {
  return (
    <section
      id="books"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <Skeleton className="h-2.5 w-20 mx-auto mb-4" />
          <Skeleton className="h-9 md:h-12 w-56 md:w-80 mx-auto" />
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-6 border-b border-bronze/40">
          <Skeleton className="h-2.5 w-24" />
          <Skeleton className="h-2.5 w-32" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <div key={i}>
              <Skeleton
                className="aspect-[2/3] w-full"
                rounded="rounded-[2px]"
              />
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="flex-1">
                  <Skeleton className="h-3.5 w-4/5" />
                  <Skeleton className="h-2 w-1/2 mt-2" />
                </div>
                <Skeleton className="h-3.5 w-10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}