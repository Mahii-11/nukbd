import { Link } from "react-router";
import { programs, previousPrograms } from "../data/content";

const readMore =
  "flex h-[26px] w-[116px] items-center justify-center rounded-full bg-plum text-[10.5px] font-bold uppercase text-white";

const card = "relative overflow-hidden rounded-[13px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]";

export default function Programs() {
  return (
    <section className="relative border-b border-[#d9a3c7] bg-[#e5e5e5] pb-[79px] pt-[76px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
        <h2 className="text-center text-[28px] font-bold uppercase leading-[34px] text-black">NUK Programs</h2>
        <p className="mt-[6px] text-center text-[15px] leading-[22px] text-[#b0147d]">Inclusive Programs for Sustainable Development</p>

        <div className="mt-[44px] grid gap-[44px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[23px]">
          {programs.map((p) => (
            <article key={p.title} className={`${card} h-[518px]`}>
              <img src={p.image} alt={p.title} className="h-[353px] w-full object-cover" />
              <h3 className="px-4 pt-[30px] text-center text-[19px] font-bold leading-[27px] text-[#14213d]">{p.title}</h3>
              <a href="#" className={`${readMore} absolute bottom-[29px] left-1/2 -translate-x-1/2`}>
                Read more
              </a>
            </article>
          ))}

          <article className={`${card} h-[502px]`}>
            <div className="grid h-[87px] grid-cols-3 gap-[2px]">
              {previousPrograms.thumbs.map((t) => (
                <img key={t} src={t} alt="" className="h-full w-full object-cover" />
              ))}
            </div>
            <h3 className="px-4 pt-[278px] text-center text-[19px] font-bold leading-[27px] text-[#14213d]">{previousPrograms.title}</h3>
            <a href="#" className={`${readMore} absolute bottom-[43px] left-1/2 -translate-x-1/2`}>
              Read more
            </a>
          </article>
        </div>
      </div>

      {/* View All straddles the bottom edge of the section */}
      <Link
        to="/parent/nuk-programs"
        className="absolute bottom-0 left-1/2 z-10 flex h-[56px] w-[107px] -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-plum text-[10.5px] font-bold uppercase text-white lg:left-[calc(50%+290px)] lg:translate-x-0"
      >
        View all
      </Link>
    </section>
  );
}
