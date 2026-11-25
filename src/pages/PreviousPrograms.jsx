import PageBanner from "../components/PageBanner";
import { ProgramItem, Pagination } from "../components/ProgramRows";
import { previousProgramsPage as d } from "../data/previousPrograms";

export default function PreviousPrograms() {
  return (
    <>
      <PageBanner title={d.title} />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[52px] px-4 pb-[96px] pt-[47px] xl:px-0">
        {d.items.map((p) => (
          <ProgramItem key={p.title} {...p} to={p.to ?? "#"} />
        ))}
      </div>

      <div className="pb-[87px]">
        <Pagination pages={d.pages} />
      </div>
    </>
  );
}
