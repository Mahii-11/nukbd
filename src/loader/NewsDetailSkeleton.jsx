export default function NewsDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[950px] animate-pulse px-4 pb-[90px] pt-[56px]">
      <div className="h-[32px] w-40 rounded-full bg-gray-300" />
      <div className="mt-[16px] h-7 w-full rounded bg-gray-300" />
      <div className="mt-2 h-7 w-2/3 rounded bg-gray-300" />
      <div className="mt-3 h-6 w-16 rounded bg-gray-300" />
      <div className="mt-[18px] aspect-[1.9] w-full bg-gray-300" />
      <div className="mt-[18px] h-4 w-64 rounded bg-gray-300" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={`h-3 rounded bg-gray-300 ${i % 4 === 3 ? "w-2/3" : "w-full"}`} />
        ))}
      </div>
    </div>
  );
}
