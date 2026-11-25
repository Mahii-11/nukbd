import PageBanner from "../components/PageBanner";
import ImageCard from "../components/ImageCard";
import { getInvolvedPage as d } from "../data/getInvolvedPage";

function SectionHeading({ children }) {
  return (
    <>
      <h2 className="font-serif text-[32px] font-normal leading-[40px] text-ink">{children}</h2>
      <hr className="-mx-[11px] mt-[20px] border-t border-[#c98fb4]" />
    </>
  );
}

const input =
  "h-[41px] w-full rounded-[6px] border-0 bg-white px-[15px] font-serif text-[14px] text-[#444] outline-none placeholder:text-[#555]";

export default function GetInvolvedPage() {
  return (
    <>
      <PageBanner title={d.title} />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[86px] pt-[48px] xl:px-0">
        {d.sections.map((s, i) => (
          <section key={s.heading} className={i ? "mt-[172px]" : ""}>
            <SectionHeading>{s.heading}</SectionHeading>
            <div className="mt-[49px] grid gap-x-[144px] gap-y-[94px] sm:grid-cols-2">
              {s.cards.map((c) => (
                <ImageCard key={c.label} c={c} />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-[172px]">
          <SectionHeading>{d.contact.heading}</SectionHeading>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="-mx-[11px] mt-[48px] rounded-[8px] bg-[#ecc6dd] px-[24px] pb-[28px] pt-[16px]"
          >
            <div className="grid gap-[22px] md:grid-cols-3">
              {d.contact.fields.map((f) => (
                <input key={f} placeholder={f} className={input} />
              ))}
            </div>
            <textarea placeholder={d.contact.message} className={`${input} mt-[22px] block h-[112px] resize-y py-[10px]`} />
            <button type="submit" className="mt-[32px] h-[47px] w-[180px] rounded-[4px] bg-[#7c0a52] text-[18px] font-bold text-white">
              {d.contact.submit}
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
