import PageBanner from "../components/PageBanner";
import { videoGallery as d } from "../data/videoGallery";

const play = (cls) => (
  <span className={`absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${cls}`}>
    <svg viewBox="0 0 24 24" className="ml-[3px] h-[28px] w-[28px] fill-white">
      <path d="M8 5v14l11-7z" />
    </svg>
  </span>
);

function Player({ v }) {
  if (v.empty) return <div style={{ height: v.h }} />;

  if (v.kind === "file") {
    return (
      <div className="relative h-[470px] bg-black">
        <p className="absolute left-[16px] top-[16px] z-10 text-[15px] font-bold text-white">{v.name}</p>
        <img src={v.poster} alt="" className="absolute inset-x-0 top-[69px] h-[334px] w-full object-cover" />
        {play("bg-[#444]/90")}
        <span className="absolute bottom-[16px] right-[16px] z-10 flex h-[29px] items-center gap-[7px] rounded-[4px] bg-[#555] px-[12px] text-[13px] text-white">
          <svg viewBox="0 0 16 16" className="h-[13px] w-[13px] fill-none stroke-white" strokeWidth="1.5">
            <path d="M6 3H3v10h10v-3M9 2h5v5M14 2L7 9" />
          </svg>
          Open in browser
        </span>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[8px] bg-black" style={{ height: v.h }}>
      <img src={v.poster} alt="" className={`h-full w-full object-cover ${v.dark ? "opacity-70" : "grayscale"}`} />
      {v.title && (
        <p className="absolute inset-x-0 top-0 flex h-[70px] items-start gap-[12px] bg-gradient-to-b from-black/80 to-transparent px-[16px] pt-[10px] text-[17px] font-bold text-white">
          <span className="mt-[2px] h-[38px] w-[38px] shrink-0 rounded-full border-2 border-white/80" />
          {v.title}
        </p>
      )}
      {!v.dark && play("bg-[#e62117]")}
    </div>
  );
}

export default function VideoGallery() {
  return (
    <>
      <PageBanner title="Research & Publications" crumb="Video Gallery" />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[76px] pt-[41px] xl:px-0">
        <h2 className="text-[26px] font-bold leading-[34px] text-[#990066]">{d.title}</h2>

        <div className="mt-[28px] grid gap-x-[22px] gap-y-[26px] md:grid-cols-2">
          {d.items.map((v) => (
            <figure key={v.caption} className="min-w-0">
              <Player v={v} />
              <figcaption className="mx-auto mt-[22px] max-w-[500px] text-center text-[13px] leading-[24px] text-[#666]">{v.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
