export default function NetworkSkeleton({ count = 2 }) {
  return Array.from({ length: count }).map((_, i) => <div key={i} className="h-[212px] animate-pulse rounded-[14px] bg-gray-300" />);
}
