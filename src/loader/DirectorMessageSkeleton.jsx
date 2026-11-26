export default function DirectorMessageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-4 py-[60px] animate-pulse">
      <div className="rounded-[10px] bg-[#f2f2f2]">
        <div className="flex items-center gap-6 px-[30px] pt-[20px] pb-[14px] sm:pl-[40px]">
          <div className="h-[130px] w-[130px] shrink-0 rounded-full bg-gray-300 sm:h-[190px] sm:w-[190px]" />
          <div className="h-7 w-64 rounded bg-gray-300" />
        </div>
        <div className="h-[110px] bg-[#b0206a]/60" />
        <div className="grid gap-8 px-[30px] py-[40px] sm:grid-cols-2 sm:px-[64px]">
          {[0, 1].map((c) => (
            <div key={c} className="space-y-3">
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className={`h-3 rounded bg-gray-300 ${i % 7 === 6 ? "w-2/3" : "w-full"}`} />
              ))}
            </div>
          ))}
        </div>
        <div className="h-[32px] rounded-b-[10px] bg-[#b0206a]/60" />
      </div>
    </div>
  );
}
