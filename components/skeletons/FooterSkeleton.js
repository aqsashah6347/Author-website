import Skeleton from "./Skeleton";

export default function FooterSkeleton() {
  return (
    <footer className="w-full">
      <div className="relative overflow-hidden rounded-t-2xl sm:rounded-t-[2rem] lg:rounded-t-[2.5rem] bg-bronze">
        <div className="relative px-5 sm:px-10 lg:px-16 py-8 sm:py-10 lg:py-12">

          {/* Top row: brand + nav + newsletter */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
            <Skeleton className="h-7 sm:h-8 w-32" />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-10" />
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-4 w-32" />
            </div>

            <Skeleton className="h-10 w-full sm:w-52 rounded-full" />
          </div>

          {/* Bottom row: copyright + socials + legal */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-7 pt-5 border-t border-cream/15">
            <Skeleton className="h-3 w-24 order-1 sm:order-none" />

            <div className="flex items-center gap-6 order-2 sm:order-none">
              <Skeleton className="w-5 h-5 sm:w-6 sm:h-6" rounded="rounded-full" />
              <Skeleton className="w-5 h-5 sm:w-6 sm:h-6" rounded="rounded-full" />
              <Skeleton className="w-5 h-5 sm:w-6 sm:h-6" rounded="rounded-full" />
            </div>

            <Skeleton className="h-3 w-24 order-3 sm:order-none" />
          </div>
        </div>
      </div>
    </footer>
  );
}