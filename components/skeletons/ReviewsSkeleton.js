import Skeleton from "./Skeleton";

export default function ReviewsSkeleton() {
  return (
    <section
      id="reviews"
      className="min-h-screen flex flex-col items-center justify-center gap-4"
    >
      <Skeleton className="w-14 h-14" rounded="rounded-full" />
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-3 w-28" />
    </section>
  );
}