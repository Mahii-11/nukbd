import { Link } from "react-router";
import { getInvolved, buttonLinks } from "../data/content";

export default function GetInvolved() {
  return (
    <section
      className="relative bg-cover bg-center pb-[60px] pt-[96px] lg:h-[330px] lg:pb-0 lg:pt-[102px]"
      style={{ backgroundImage: `url(${getInvolved.image})` }}
    >
      <div className="absolute inset-0 bg-[#e0507f]/60" />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 text-center xl:px-0">
        <p className="font-serif text-[16px] leading-[22px] text-[#7c1f5b]">Stay Connected</p>
        <h2 className="font-serif text-[32px] leading-[40px] text-[#1f2a44]">Get Involved With</h2>
        <div className="mx-auto mt-[19px] grid max-w-[1175px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[52px]">
          {getInvolved.buttons.map((b, i) => (
            <Link
              key={i}
              to={buttonLinks[b] ?? "#"}
              className="flex h-[45px] items-center justify-center rounded-full bg-plum text-[14px] font-bold text-white"
            >
              {b}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
