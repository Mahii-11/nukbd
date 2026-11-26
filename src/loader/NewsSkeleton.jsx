export default function NewsSkeleton({ count = 4 }) {
  return Array.from({ length: count }).map((_, i) => (
    <article key={i} className="flex animate-pulse flex-col gap-4 sm:flex-row sm:gap-[23px]">
      <div className="h-[157px] w-full shrink-0 bg-gray-300 sm:w-[278px]" />
      <div className="sm:w-[260px]">
        <div className="h-5 w-full rounded bg-gray-300" />
        <div className="mt-2 h-5 w-2/3 rounded bg-gray-300" />
        <div className="mt-3 h-3 w-full rounded bg-gray-300" />
        <div className="mt-2 h-3 w-4/5 rounded bg-gray-300" />
        <div className="mt-[14px] h-[24px] w-[89px] rounded-full bg-gray-300" />
      </div>
    </article>
  ));
}
