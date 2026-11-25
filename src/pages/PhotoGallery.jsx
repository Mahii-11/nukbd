import { useState } from "react";
import PageBanner from "../components/PageBanner";
import { photoGallery as d } from "../data/photoGallery";

export default function PhotoGallery() {
  const [active, setActive] = useState(0);

  return (
    <>
      <PageBanner title={d.title} />

      <section className="bg-[#f1f1f1] pb-[52px] pt-[35px]">
        <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
          <h2 className="text-[26px] font-bold leading-[34px] text-[#990066]">{d.title}</h2>

          <div className="mt-[28px] flex flex-col gap-[20px] md:flex-row md:gap-[21px]">
            {/* tabs */}
            <ul className="flex shrink-0 flex-row flex-wrap gap-[6px] md:w-[227px] md:flex-col md:items-end md:gap-[6px]">
              {d.tabs.map((t, i) => (
                <li key={t.label}>
                  <button
                    onClick={() => setActive(i)}
                    className={`rounded-[4px] px-[7px] py-[6px] text-right text-[14px] leading-[18px] ${
                      i === active ? "bg-[#990066] text-white" : "text-black"
                    }`}
                  >
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* photos */}
            <div className="min-h-[274px] flex-1 rounded-[6px] bg-white p-[13px] shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
              <div className="grid grid-cols-2 gap-[14px] md:grid-cols-3 md:gap-x-[14px] md:gap-y-[25px]">
                {d.tabs[active].photos.map((p) => (
                  <a key={p} href="#" className="block overflow-hidden rounded-[10px] border border-[#c0508f] shadow-[0_8px_18px_rgba(0,0,0,0.18)]">
                    <img src={p} alt="" className="h-[106px] w-full object-cover" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
