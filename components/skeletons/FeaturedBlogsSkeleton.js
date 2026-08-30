import Skeleton from "./Skeleton";

const CARD_COUNT = 3;

export default function FeaturedBlogsSkeleton() {
  return (
    <section
      id="articles"
      className="relative w-full bg-obsidian-deep py-14 md:py-20 px-3 sm:px-4 md:px-6 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-7 md:mb-10">
          <div>
            <Skeleton className="h-2.5 w-20 mb-3" />
            <Skeleton className="h-9 md:h-12 w-48 md:w-72" />
          </div>
          <Skeleton className="h-2.5 w-32" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-6 md:gap-x-8 gap-y-8 md:gap-y-10">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <div key={i}>
              <div className="relative">
                <Skeleton className="aspect-[4/3] w-full" rounded="rounded-[2px]" />
                <Skeleton className="absolute top-3 left-3 h-4 w-14" />
                <Skeleton className="absolute top-3 right-3 h-4 w-10" />
              </div>
              <div className="mt-4">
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