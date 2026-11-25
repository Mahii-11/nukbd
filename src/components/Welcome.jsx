import { director, story } from "../data/content";

const readMore =
  "flex h-[24px] w-[116px] items-center justify-center rounded-full text-[10px] font-bold uppercase";

export default function Welcome() {
  return (
    <section className="bg-[#f8f9fb] py-12 lg:py-[81px]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 lg:grid-cols-[385px_1fr] lg:gap-[23px] xl:px-0">
        {/* Executive Director message */}
        <article className="flex min-h-[754px] flex-col rounded-[16px] bg-[#7c1f5b] p-[11px] text-white">
          <div className="rounded-[10px] bg-white p-1">
            <img src={director.image} alt="Executive Director" className="h-[424px] w-full rounded-[7px] object-cover" />
          </div>
          <div className="px-[25px] pt-[50px]">
            <h3 className="text-[21px] font-bold leading-[28px]">{director.title}</h3>
            <p className="mt-[18px] text-justify text-[13.5px] leading-[24px] text-[#b4739f]">{director.text}</p>
            <a href="#" className={`${readMore} mt-[18px] bg-white text-[#7c1f5b]`}>
              Read more
            </a>
          </div>
        </article>

        {/* Our Story */}
        <article className="flex min-h-[754px] flex-col rounded-[16px] bg-[#ead0e0] p-[11px]">
          <div className="grid h-[424px] grid-cols-2 grid-rows-2 gap-[14px] rounded-[10px] bg-gradient-to-br from-[#ffd6e8] to-[#ffc0dc] p-[19px]">
            <div className="col-span-1 row-span-1 bg-white p-[3px]">
              <img src={story.photos[0]} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="font-bold text-[#c9188c]" style={{ fontSize: 13 }}>
                • CENTER FOR WOMENS INITIATIVES •
              </span>
              <span className="mt-2 text-[26px] font-bold leading-[30px] tracking-wide text-[#e0165f]">NARI UDDUG KENDRA</span>
              <span className="mt-2 text-[11px] text-[#7c1f5b]">2/1 Babor Road, Block-B, MOHAMMADPUR, DHAKA 1207.</span>
            </div>
            <div className="bg-white p-[3px]">
              <img src={story.photos[1]} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="bg-white p-[3px]">
              <img src={story.photos[2]} alt="" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="px-[25px] pt-[41px]">
            <h3 className="text-[24px] font-bold leading-[30px] text-[#8b0f6a]">{story.title}</h3>
            <p className="mt-[16px] text-justify text-[14px] leading-[26px] text-[#777]">{story.text}</p>
            <a href="#" className={`${readMore} mt-[20px] bg-plum text-white`}>
              Read more
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
