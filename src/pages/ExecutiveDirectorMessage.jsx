import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import DirectorMessageSkeleton from "../loader/DirectorMessageSkeleton";
import { getDirectorMessage } from "../services/api";
import { handleImgError } from "../utils/imageFallback";

// long_description paragraphs are separated by blank lines; the trailing
// name / designation / institute lines are rendered separately as a signature.
const toParagraphs = (d) => {
  const signature = [d.name, d.designation, d.institute].map((v) => v?.trim());
  return (d.long_description || "")
    .split(/(?:\r?\n){2,}/)
    .map((p) => p.trim())
    .filter((p) => p && !signature.includes(p));
};

export default function ExecutiveDirectorMessage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMessage = async () => {
      try {
        setLoading(true);
        setData(await getDirectorMessage());
      } catch (error) {
        console.error("Error loading Director Message data", error);
      } finally {
        setLoading(false);
      }
    };

    loadMessage();
  }, []);

  const title = data?.title || "Executive Director Message";

  return (
    <>
      <PageBanner title={title} />

      {loading ? (
        <DirectorMessageSkeleton />
      ) : (
        data && (
          <section className="mx-auto w-full max-w-[900px] px-4 py-[60px]">
            <div className="rounded-[10px] bg-[#f2f2f2] shadow-[0_0_14px_rgba(0,0,0,0.08)]">
              {/* Header: photo + title */}
              <div className="relative flex items-start gap-5 px-[24px] pt-[20px] sm:px-[40px]">
                <div className="relative z-10 h-[130px] w-[130px] shrink-0 overflow-hidden rounded-full border-[3px] border-[#c9188c] bg-white sm:-mb-[60px] sm:h-[190px] sm:w-[190px]">
                  <img
                    src={data.image}
                    onError={handleImgError}
                    alt={data.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h2 className="pt-[14px] text-[22px] font-bold leading-[30px] text-[#b0206a] sm:pt-[18px] sm:text-[27px]">
                  {data.title}
                </h2>
              </div>

              {/* Quote band */}
              <div className="relative mt-[14px] bg-[#b0206a] px-[24px] py-[26px] text-white sm:pl-[256px] sm:pr-[30px] sm:pt-[32px]">
                <span
                  aria-hidden="true"
                  className="absolute right-[48px] -top-[22px] hidden font-serif text-[110px] font-bold leading-none text-[#b0206a] opacity-80 sm:block"
                >
                  ”
                </span>
                <p className="text-[14.5px] leading-[26px]">{data.quote}</p>
              </div>

              {/* Message body */}
              <div className="px-[24px] pt-[40px] pb-[50px] sm:px-[64px]">
                <div className="text-justify text-[14px] leading-[24px] text-[#a0206a] md:columns-2 md:gap-x-[32px]">
                  {toParagraphs(data).map((p, i) => (
                    <p key={i} className="mb-[18px]">
                      {p}
                    </p>
                  ))}
                  <div className="mt-[28px] break-inside-avoid text-left text-[14px] leading-[20px]">
                    <p className="font-bold">{data.name}</p>
                    <p className="pl-[28px]">{data.designation}</p>
                    <p>{data.institute}</p>
                  </div>
                </div>
              </div>

              <div className="h-[32px] rounded-b-[10px] bg-[#8e2360]" />
            </div>
          </section>
        )
      )}
    </>
  );
}
