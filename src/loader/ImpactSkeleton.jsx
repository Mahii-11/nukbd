export default function ImpactSkeleton() {
  return (
    <div className="mt-[48px] grid grid-cols-2 gap-y-8 animate-pulse lg:grid-cols-4 lg:gap-0">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-[24px]">
          <span className="h-[58px] w-[64px] shrink-0 rounded-[8px] bg-white/20" />
          <div>
            <div className="h-[44px] w-24 rounded bg-white/25 lg:h-[50px]" />
            <div className="mt-[8px] h-3 w-28 rounded bg-white/20" />
          </div>
        </div>
      ))}
    </div>
  );
}
