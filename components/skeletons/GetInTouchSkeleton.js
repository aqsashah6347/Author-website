import Skeleton from "./Skeleton";

export default function GetInTouchSkeleton() {
  return (
    <section className="px-6 pt-32 pb-24">
      <div className="max-w-[720px] mx-auto">
        <Skeleton className="h-3 w-32 mb-4" />
        <Skeleton className="h-9 w-56 mb-4" />
        <Skeleton className="h-3 w-full mb-2" />
        <Skeleton className="h-3 w-2/3 mb-12" />

        <div className="flex flex-col gap-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-11 w-40 rounded-full" />
        </div>
      </div>
    </section>
  );
}