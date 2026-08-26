import Skeleton from "./Skeleton";

export default function FeaturedReviewsSkeleton() {
  return (
    <section
      id="reviews"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 flex flex-col items-center gap-4"
    >
      <Skeleton className="h-2.5 w-16" />
      <Skeleton className="h-9 md:h-12 w-40" />
      <Skeleton className="w-14 h-14 mt-4" rounded="rounded-full" />
      <Skeleton className="h-3 w-24" />
    </section>
  );
}