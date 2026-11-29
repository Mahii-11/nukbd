import { Link } from "react-router";
import useSettings from "../services/useSettings";
import { handleImgError } from "../utils/imageFallback";

// Site logo, admin panel থেকে আসে। `field` = "header_logo" | "footer_logo", `width` px-এ।
export default function Logo({ field = "header_logo", width = 218, className = "" }) {
  const settings = useSettings();
  const src = settings?.[field] || settings?.site_logo;
  const name = settings?.site_name || "Home";

  return (
    <Link to="/" aria-label={name} className={`block shrink-0 ${className}`} style={{ width }}>
      {src ? (
        <img src={src} onError={handleImgError} alt={name} className="h-auto w-full" />
      ) : settings === undefined ? (
        <span className="block aspect-[5/1] w-full animate-pulse rounded bg-gray-300" />
      ) : (
        <span className="text-[17px] font-bold text-plum">{name}</span>
      )}
    </Link>
  );
}
