export default function WelcomeStorySkeleton() {
  return (
    <article className="flex min-h-[754px] flex-col rounded-[16px] bg-[#ead0e0] p-[11px] animate-pulse">
      <div className="grid h-[424px] grid-cols-2 grid-rows-2 gap-[14px] rounded-[10px] bg-[#ffd6e8] p-[19px]">
        <div className="bg-white/70" />
        <div className="flex flex-col items-center justify-center">
          <div className="h-3 w-40 rounded bg-[#c9188c]/25" />
          <div className="mt-3 h-6 w-44 rounded bg-[#e0165f]/25" />
          <div className="mt-3 h-2.5 w-48 rounded bg-[#7c1f5b]/20" />
        </div>
        <div className="bg-white/70" />
        <div className="bg-white/70" />
      </div>
      <div className="px-[25px] pt-[41px]">
        <div className="h-6 w-32 rounded bg-[#8b0f6a]/25" />
        <div className="mt-[16px] space-y-3">
          <div className="h-3 w-full rounded bg-gray-400/30" />
          <div className="h-3 w-full rounded bg-gray-400/30" />
          <div className="h-3 w-full rounded bg-gray-400/30" />
          <div className="h-3 w-full rounded bg-gray-400/30" />
          <div className="h-3 w-3/4 rounded bg-gray-400/30" />
        </div>
        <div className="mt-[20px] h-[24px] w-[116px] rounded-full bg-[#8b0f6a]/25" />
      </div>
    </article>
  );
}
