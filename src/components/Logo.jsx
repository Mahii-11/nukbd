import { Link } from "react-router";

// Nari Uddug Kendra logo: ringed "nuk" mark + wordmark. `width` scales the whole lockup.
export default function Logo({ width = 218, className = "" }) {
  return (
    <Link to="/" aria-label="Nari Uddug Kendra" className={`block shrink-0 ${className}`} style={{ width }}>
      <svg viewBox="0 0 218 42" width="100%" role="img">
        <g fill="none" stroke="#8a3d78" strokeWidth="1.6">
          <ellipse cx="22" cy="21" rx="21" ry="12" transform="rotate(-12 22 21)" />
          <ellipse cx="22" cy="21" rx="17" ry="9.5" transform="rotate(-12 22 21)" />
        </g>
        <text x="22" y="26" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="15" fill="#7c1f5b">
          nuk
        </text>
        <text x="48" y="22" fontFamily="Arial" fontWeight="700" fontSize="17" fill="#7c1f5b">
          Nari Uddug Kendra
        </text>
        <text x="49" y="32" fontFamily="Arial" fontSize="6.8" fill="#8a3d78">
          (CENTER FOR WOMEN&apos;S INITIATIVES)
        </text>
      </svg>
    </Link>
  );
}
