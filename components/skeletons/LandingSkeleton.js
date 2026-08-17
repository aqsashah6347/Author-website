import Skeleton from "./Skeleton";

const WHEEL_ROWS = [
  { width: "78%", opacity: 0.35 },
  { width: "88%", opacity: 0.55 },
  { width: "70%", opacity: 1 },
  { width: "84%", opacity: 0.55 },
  { width: "60%", opacity: 0.35 },
];

function WheelSkeleton({ side }) {
  const isLeft = side === "left";
  return (
    <div
      className={`hidden lg:flex absolute ${
        isLeft ? "left-0 items-start" : "right-0 items-end"
      } top-1/2 -translate-y-1/2 h-[300px] w-[26%] flex-col justify-center z-20 overflow-hidden`}
    >
      <Skeleton
        className="h-3 w-16 mb-5"
        style={{ marginLeft: isLeft ? 40 : 0, marginRight: isLeft ? 0 : 40 }}
      />
      <div
        className="flex flex-col gap-6 w-full"
        style={{ paddingLeft: isLeft ? 40 : 0, paddingRight: isLeft ? 0 : 40 }}
      >
        {WHEEL_ROWS.map((row, i) => (
          <Skeleton
            key={i}
            className="h-4"
            style={{
              width: row.width,
              opacity: row.opacity,
              marginLeft: isLeft ? 0 : "auto",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function LandingSkeleton() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-obsidian flex items-center justify-center px-6"
    >
      <div
        className="relative w-full max-w-[1100px] mx-auto z-10"
        style={{ aspectRatio: "1100 / 680" }}
      >
        {/* portrait / video circle */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          style={{ width: "45.5%", aspectRatio: "1 / 1" }}
        >
          <Skeleton className="w-full h-full" rounded="rounded-full" />
        </div>

        {/* name + tagline */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-5 w-[70%] z-20">
          <Skeleton className="h-10 md:h-14 w-3/5" />
          <div className="mt-2 flex flex-col items-center gap-3">
            <Skeleton className="h-2.5 w-44" />
            <Skeleton className="h-px w-16" rounded="rounded-none" />
          </div>
        </div>

        <Skeleton
          className="absolute left-1/2 -translate-x-1/2 bottom-[3%] h-3 w-24 z-20"
        />
      </div>

      <WheelSkeleton side="left" />
      <WheelSkeleton side="right" />
    </section>
  );
}