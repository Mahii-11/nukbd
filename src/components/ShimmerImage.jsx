import { useState } from "react";
import { handleImgError } from "../utils/imageFallback";

// ছবি নামা পর্যন্ত shimmer, তারপর fade-in। মাপ (height ইত্যাদি) className দিয়ে আসে।
export default function ShimmerImage({ src, alt, className = "" }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`${className} ${loaded ? "" : "shimmer"}`}>
      <img
        src={src}
        onLoad={() => setLoaded(true)}
        onError={handleImgError}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
