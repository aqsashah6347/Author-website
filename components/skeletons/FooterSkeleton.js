import Skeleton from "./Skeleton";

export default function FooterSkeleton() {
  return (
    <footer className="py-10 flex flex-col items-center justify-center gap-2 border-t border-bronze/30">
      <Skeleton className="w-9 h-9" rounded="rounded-full" />
      <Skeleton className="h-3 w-32 mt-1" />
    </footer>
  );
}