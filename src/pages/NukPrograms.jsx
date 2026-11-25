import PageBanner from "../components/PageBanner";
import { Row, ReadMoreRow, ProgramItem, Pagination } from "../components/ProgramRows";
import { nukPrograms as d } from "../data/nukPrograms";

// 3x3 collage with the "PREVIOUS PROGRAMS" tile in the middle
function Collage({ thumbs }) {
  const cells = [...thumbs, ...thumbs, ...thumbs].slice(0, 8);
  cells.splice(4, 0, null);
  return (
    <div className="grid h-full grid-cols-3 gap-[2px] bg-white">
      {cells.map((c, i) =>
        c ? (
          <img key={i} src={c} alt="" className="h-full w-full object-cover" />
        ) : (
          <div key={i} className="flex flex-col items-center justify-center bg-[#f1f0ee] text-center font-serif text-[15px] leading-[22px] tracking-[0.18em] text-[#777]">
            <span>PREVIOUS</span>
            <span>PROGRAMS</span>
          </div>
        ),
      )}
    </div>
  );
}

export default function NukPrograms() {
  return (
    <>
      <PageBanner title={d.title} />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[52px] px-4 pb-[117px] pt-[47px] xl:px-0">
        {d.items.map((p) => (
          <ProgramItem key={p.title} image={p.image} title={p.title} paras={[p.text]} to={p.to} serif={p.serif} />
        ))}

        <Row image={<Collage thumbs={d.previous.thumbs} />}>
          <h2 className="pt-[1px] text-[19px] font-normal leading-[24px] text-ink">{d.previous.title}</h2>
          <p className="mt-[18px] text-[13px] leading-[24px] text-[#666]">{d.previous.text}</p>
          <ReadMoreRow to={d.previous.to} />
        </Row>
      </div>

      <div className="pb-[87px]">
        <Pagination pages={d.pages} />
      </div>
    </>
  );
}
