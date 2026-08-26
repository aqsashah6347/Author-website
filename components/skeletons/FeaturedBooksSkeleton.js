import Skeleton from "./Skeleton";

const CARD_COUNT = 3;

export default function FeaturedBooksSkeleton() {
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
          <Skeleton className="h-2.5 w-28" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-[2/3] w-full" rounded="rounded-[2px]" />
              <div className="mt-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}