export default function DirectorCardSkeleton() {
  return (
    <article className="flex min-h-[754px] flex-col rounded-[16px] bg-[#7c1f5b] p-[11px] animate-pulse">
      <div className="rounded-[10px] bg-white/90 p-1">
        <div className="h-[424px] w-full rounded-[7px] bg-gray-300" />
      </div>
      <div className="px-[25px] pt-[50px]">
        <div className="h-6 w-56 rounded bg-white/25" />
        <div className="mt-[18px] space-y-3">
          <div className="h-3 w-full rounded bg-white/20" />
          <div className="h-3 w-full rounded bg-white/20" />
          <div className="h-3 w-full rounded bg-white/20" />
          <div className="h-3 w-2/3 rounded bg-white/20" />
        </div>
        <div className="mt-[18px] h-[24px] w-[116px] rounded-full bg-white/30" />
      </div>
    </article>
  );
}
