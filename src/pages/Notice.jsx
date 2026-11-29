import { useEffect, useState } from "react";
import NoticeSkeleton from "../loader/NoticeSkeleton";
import { getNotices } from "../services/api";

// Plum "download document" icon
function FileIcon() {
  return (
    <svg viewBox="0 0 31 46" className="h-[46px] w-[31px]" aria-hidden>
      <path d="M0 3a3 3 0 0 1 3-3h16l12 12v31a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z" fill="#990066" />
      <path d="M19 0l12 12H22a3 3 0 0 1-3-3z" fill="#fff" opacity=".85" />
      <path d="M15.5 17v13m-6-5l6 6 6-6" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8" y="35" width="15" height="3.4" rx="1.2" fill="#fff" />
    </svg>
  );
}

const row = "mb-[10px] flex min-h-[70px] flex-col gap-[8px] border border-[#e6a9cf] px-[20px] py-[16px] lg:grid lg:grid-cols-[440px_520px_1fr] lg:items-center lg:gap-0";

export default function Notice() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const loadNotices = async () => {
      try {
        setNotices(await getNotices());
      } catch (error) {
        console.error("Error loading Notices", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    loadNotices();
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-[78px] pt-[44px] xl:px-0">
      <h1 className="text-center text-[24px] font-bold leading-[34px] text-[#444]">NOTICE</h1>

      {!loading && notices.length === 0 ? (
        <p className="mt-[30px] text-center text-[14px] text-[#666]">
          {failed ? "Could not load the notices. Please try again later." : "No notices available yet."}
        </p>
      ) : (
        <ul className="mt-[30px]">
          {loading ? (
            <NoticeSkeleton className={row} />
          ) : (
            notices.map((n) => (
              <li key={n.id} className={row}>
                <span className="text-[14px] leading-[24px] text-[#8a8a8a] lg:pr-[40px]">{n.title}</span>
                <span className="text-[14px] leading-[24px] text-[#8a8a8a] lg:pr-[40px]">{n.deadline}</span>
                {n.pdf && (
                  <a href={n.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Download ${n.title}`} className="block w-fit">
                    <FileIcon />
                  </a>
                )}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
