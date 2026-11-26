export default function ArticlesSkeleton({ count = 3 }) {
  return Array.from({ length: count }).map((_, i) => (
    <article key={i} className="flex animate-pulse flex-col gap-[20px] md:flex-row md:gap-[61px]">
      <div className="h-[355px] w-full shrink-0 bg-gray-300 md:w-[347px]" />
      <div className="min-w-0 flex-1 pt-[8px]">
        <div className="h-6 w-3/4 rounded bg-gray-300" />
        <div className="mt-[22px] space-y-3">
          <div className="h-3 w-full rounded bg-gray-300" />
          <div className="h-3 w-full rounded bg-gray-300" />
          <div className="h-3 w-2/3 rounded bg-gray-300" />
        </div>
        <div className="mt-[20px] flex justify-between border-t border-[#f1d6e6] pt-[14px]">
          <div className="h-4 w-48 rounded bg-gray-300" />
          <div className="h-4 w-28 rounded bg-gray-300" />
        </div>
      </div>
    </article>
  ));
}
