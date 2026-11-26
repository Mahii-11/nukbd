import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import PdfCard from "../components/PdfCard";
import { Pagination } from "../components/ProgramRows";
import { getBrochures } from "../services/api";

const TITLE = "Brochures";
const PER_PAGE = 8;
const CARD_RATIO = "aspect-[190/290]";

export default function Brochures() {
  const [brochures, setBrochures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadBrochures = async () => {
      try {
        setBrochures(await getBrochures());
      } catch (error) {
        console.error("Error loading Brochures", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    loadBrochures();
  }, []);

  const pages = Math.ceil(brochures.length / PER_PAGE);
  const visible = brochures.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changePage = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageBanner title="Research & Publications" crumb={TITLE} />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[61px] pt-[41px] xl:px-0">
        <h2 className="text-[19px] font-bold leading-[27px] text-[#b0147d]">{TITLE}</h2>

        {!loading && brochures.length === 0 ? (
          <p className="mt-[18px] text-[14px] text-[#666]">
            {failed ? "Could not load the brochures. Please try again later." : "No brochures available yet."}
          </p>
        ) : (
          <div className="mt-[18px] grid grid-cols-2 gap-x-[19px] gap-y-[27px] lg:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <div key={i} className={`${CARD_RATIO} animate-pulse rounded-[12px] bg-gray-300`} />)
              : visible.map((b) => <PdfCard key={b.id} image={b.image} pdf={b.pdf} label={`Brochure ${b.serial}`} className={CARD_RATIO} />)}
          </div>
        )}
      </div>

      {pages > 1 && (
        <div className="pb-[64px]">
          <Pagination pages={pages} page={page} onChange={changePage} />
        </div>
      )}
    </>
  );
}
