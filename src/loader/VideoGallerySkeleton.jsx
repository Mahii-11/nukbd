export default function VideoGallerySkeleton({ count = 2 }) {
  return Array.from({ length: count }).map((_, i) => <div key={i} className="aspect-video w-full animate-pulse rounded-[8px] bg-gray-300" />);
}
