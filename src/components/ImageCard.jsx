import { Link } from "react-router";

// Photo card with a plum gradient label bar (Get Involved and Research & Publications pages).
export default function ImageCard({ c }) {
  return (
    <Link to={c.to} className="block overflow-hidden rounded-[12px] shadow-[0_10px_24px_rgba(0,0,0,0.15)]">
      <img src={c.image} alt="" className="h-[188px] w-full object-cover" />
      <span className="flex h-[50px] items-center justify-center bg-gradient-to-r from-[#8b1a5c] via-[#b8296f] to-[#8b1a5c] text-[18px] font-bold text-white">
        {c.label}
      </span>
    </Link>
  );
}
