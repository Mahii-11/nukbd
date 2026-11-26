export default function HeroSkeleton() {
  return (
    <section className="relative h-[340px] w-full overflow-hidden bg-gray-300 sm:h-[547px] animate-pulse">
      <div className="absolute inset-x-0 top-[70%] -translate-y-1/2 px-4 flex flex-col items-center">
        <div className="h-7 w-72 max-w-full rounded bg-gray-400/70 sm:h-9 sm:w-[420px]" />
        <div className="mt-[14px] h-3 w-64 max-w-full rounded bg-gray-400/60" />
        <div className="mt-2 h-3 w-48 max-w-full rounded bg-gray-400/60" />
      </div>
    </section>
  );
}
