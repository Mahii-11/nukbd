import { Link } from "react-router";
import { getInvolved } from "../data/content";

// Inner-page banner: pink-washed photo, serif title bottom-left, breadcrumb bottom-right.
export default function PageBanner({ title, crumb }) {
  return (
    <section
      className="relative h-[160px] bg-cover bg-center sm:h-[214px]"
      style={{ backgroundImage: `url(${getInvolved.image})` }}
    >
      <div className="absolute inset-0 bg-[#f0509a]/55" />
      <div className="relative mx-auto flex h-full w-full max-w-[1200px] items-end justify-between px-4 pb-[14px] font-serif text-white xl:px-0">
        <h1 className="line-clamp-2 max-w-[62%] text-[30px] font-normal leading-[40px]">{title}</h1>
        <p className="max-w-[36%] pb-[6px] text-right text-[15px] leading-[20px]">
          <Link to="/">Home</Link> / {crumb ?? title}
        </p>
      </div>
    </section>
  );
}
