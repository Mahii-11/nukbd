export default function AnnualReportsSkeleton({ count = 3 }) {
  return Array.from({ length: count }).map((_, i) => <div key={i} className="aspect-[384/470] animate-pulse rounded-[12px] bg-gray-300" />);
}
