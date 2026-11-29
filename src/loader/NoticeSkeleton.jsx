export default function NoticeSkeleton({ count = 6, className = "" }) {
  return Array.from({ length: count }).map((_, i) => (
    <li key={i} className={className}>
      <div className="h-[14px] w-4/5 animate-pulse rounded bg-gray-300" />
      <div className="h-[14px] w-3/5 animate-pulse rounded bg-gray-300" />
      <div className="h-[46px] w-[31px] animate-pulse rounded bg-gray-300" />
    </li>
  ));
}
