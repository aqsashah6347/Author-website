import Skeleton from "./Skeleton";

const CARD_COUNT = 3;

export default function FeaturedBlogsSkeleton() {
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
          <Skeleton className="h-2.5 w-32" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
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