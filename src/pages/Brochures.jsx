import PageBanner from "../components/PageBanner";
import { Pagination } from "../components/ProgramRows";
import { brochures as d } from "../data/brochures";

export default function Brochures() {
  return (
    <>
      <PageBanner title="Research & Publications" crumb={d.breadcrumb} />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[61px] pt-[41px] xl:px-0">
        <h2 className="text-[19px] font-bold leading-[27px] text-[#b0147d]">{d.title}</h2>

        <div className="mt-[18px] grid grid-cols-2 gap-x-[19px] gap-y-[27px] lg:grid-cols-4">
          {d.items.map((b) => (
            <a key={b.title} href="#" className="block overflow-hidden rounded-[12px] shadow-[0_10px_24px_rgba(0,0,0,0.15)]">
              <img src={b.image} alt={b.title} className="aspect-[190/290] w-full object-cover" />
            </a>
          ))}
        </div>
      </div>

      <div className="pb-[64px]">
        <Pagination pages={d.pages} />
      </div>
    </>
  );
}
