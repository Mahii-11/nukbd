import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import PdfCard from "../components/PdfCard";
import { Pagination } from "../components/ProgramRows";
import AnnualReportsSkeleton from "../loader/AnnualReportsSkeleton";
import { getAnnualReports } from "../services/api";

const TITLE = "Latest Global Annual Reports";
const PER_PAGE = 6;

export default function AnnualReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadReports = async () => {
      try {
        setReports(await getAnnualReports());
      } catch (error) {
        console.error("Error loading Annual Reports", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  const pages = Math.ceil(reports.length / PER_PAGE);
  const visible = reports.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changePage = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageBanner title="Research & Publications" crumb={TITLE} />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[90px] pt-[50px] xl:px-0">
        <h2 className="text-[30px] font-bold leading-[38px] text-plum">{TITLE}</h2>

        {!loading && reports.length === 0 ? (
          <p className="mt-[32px] text-[14px] text-[#666]">
            {failed ? "Could not load the annual reports. Please try again later." : "No annual reports available yet."}
          </p>
        ) : (
          <div className="mt-[32px] grid gap-x-[24px] gap-y-[42px] sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              <AnnualReportsSkeleton />
            ) : (
              visible.map((r) => <PdfCard key={r.id} image={r.image} pdf={r.pdf} label={`Annual report ${r.serial}`} className="aspect-[384/470]" />)
            )}
          </div>
        )}

        {pages > 1 && (
          <div className="mt-[90px]">
            <Pagination pages={pages} page={page} onChange={changePage} />
          </div>
        )}
      </div>
    </>
  );
}
