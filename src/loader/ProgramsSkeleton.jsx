// আসল program card-এর হুবহু মাপে, যাতে data আসার পর layout না লাফায়
export default function ProgramsSkeleton({ count = 5 }) {
  return Array.from({ length: count }).map((_, i) => (
    <article key={i} aria-hidden="true" className="relative h-[518px] overflow-hidden rounded-[13px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
      <div className="shimmer h-[353px] w-full" />
      <div className="shimmer mx-auto mt-[35px] h-[17px] w-3/4 rounded" />
      <div className="shimmer mx-auto mt-[10px] h-[17px] w-1/2 rounded" />
      <div className="shimmer absolute bottom-[29px] left-1/2 h-[26px] w-[116px] -translate-x-1/2 rounded-full" />
    </article>
  ));
}
