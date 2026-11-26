import { useEffect, useState } from "react";
import { getImpactStats } from "../services/api";
import ImpactSkeleton from "../loader/ImpactSkeleton";

// API শুধু stats দেয়, তাই heading এখানে থাকছে
const TITLE = "Our Impact 1991-2025";

// Soft rounded tile with a plum line-icon inside.
function StatIcon({ name }) {
  const common = { fill: "none", stroke: "#8a2a6e", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <span className="flex h-[58px] w-[64px] shrink-0 items-center justify-center rounded-[8px] bg-[#f5d9e8]">
      <svg viewBox="0 0 40 40" className="h-[40px] w-[40px]" {...common}>
        {name === "calendar" && (
          <>
            <rect x="5" y="9" width="30" height="26" rx="3" fill="#fff" />
            <path d="M12 5v7M28 5v7" strokeWidth="3" />
            <text x="20" y="28" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="11" fill="#8a2a6e" stroke="none">
              1991
            </text>
          </>
        )}
        {name === "board" && (
          <>
            <rect x="7" y="6" width="26" height="19" rx="2" fill="#fff" />
            <path d="M12 12h5M12 17h5M22 12h6M22 17h6M13 25l-4 10M27 25l4 10M20 25v10" />
          </>
        )}
        {name === "pin" && (
          <>
            <path d="M20 35s-11-9.500-11-18a11 11 0 0 1 22 0c0 8.500-11 18-11 18z" fill="#fff" />
            <circle cx="20" cy="17" r="4" />
          </>
        )}
        {name === "people" && (
          <>
            <circle cx="20" cy="13" r="4.500" fill="#fff" />
            <circle cx="9.500" cy="17" r="3.500" fill="#fff" />
            <circle cx="30.500" cy="17" r="3.500" fill="#fff" />
            <path d="M12 33v-5a8 8 0 0 1 16 0v5zM3 31v-3a5 5 0 0 1 5-5M37 31v-3a5 5 0 0 0-5-5" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function Impact() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        setStats(await getImpactStats());
      } catch (error) {
        console.error("Error loading Impact stats", error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return (
    <section className="bg-gradient-to-r from-[#7a1f5c] to-[#b32b63] pb-[100px] pt-[118px] text-white lg:h-[408px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
        <h2 className="text-center text-[27px] font-normal leading-[36px]">{TITLE}</h2>
        {loading ? (
          <ImpactSkeleton />
        ) : (
          <div className="mt-[48px] grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-0">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-[24px]">
                <StatIcon name={s.icon} />
                <div>
                  <div className="text-[48px] font-normal leading-[52px] text-[#ff9800] lg:text-[58px]">{s.value}</div>
                  <div className="mt-[2px] text-[11px] leading-[16px]">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
