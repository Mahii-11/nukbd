import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import ShimmerImage from "../components/ShimmerImage";
import { getGalleryCategories, getGalleryPhotos } from "../services/api";

const TITLE = "Photo Gallery";
const grid = "grid grid-cols-2 gap-[14px] md:grid-cols-3 md:gap-x-[14px] md:gap-y-[25px]";
const frame = "block overflow-hidden rounded-[10px] border border-[#c0508f] shadow-[0_8px_18px_rgba(0,0,0,0.18)]";

function Message({ children }) {
  return <p className="py-[40px] text-center text-[14px] text-[#666]">{children}</p>;
}

export default function PhotoGallery() {
  const [categories, setCategories] = useState(null); // null = এখনো load হচ্ছে
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState({ slug: null, photos: [], failed: false });
  const [categoriesFailed, setCategoriesFailed] = useState(false);

  // কোনো tab না চাপা পর্যন্ত প্রথম category
  const active = selected ?? categories?.[0]?.id;

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategories(await getGalleryCategories());
      } catch (error) {
        console.error("Error loading Gallery categories", error);
        setCategoriesFailed(true);
        setCategories([]);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    if (!active) return;
    let current = true; // দ্রুত tab বদলালে পুরনো response বাদ যাবে

    const loadPhotos = async () => {
      let photos = [];
      let failed = false;
      try {
        photos = await getGalleryPhotos(active);
      } catch (error) {
        console.error("Error loading Gallery photos", error);
        failed = true;
      }
      if (current) setResult({ slug: active, photos, failed });
    };

    loadPhotos();
    return () => {
      current = false;
    };
  }, [active]);

  const label = categories?.find((c) => c.id === active)?.label;
  const loading = categories === null || (active && result.slug !== active);

  const renderPhotos = () => {
    if (loading) {
      return (
        <div className={grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="shimmer h-[108px] rounded-[10px]" />
          ))}
        </div>
      );
    }
    if (categoriesFailed || result.failed) return <Message>Could not load the photos. Please try again later.</Message>;
    if (!active || result.photos.length === 0) return <Message>No photos available yet.</Message>;

    return (
      <div className={grid}>
        {result.photos.map((p, i) => (
          <a key={p.imageSrc} href={p.imageSrc} target="_blank" rel="noopener noreferrer" className={frame}>
            <ShimmerImage src={p.imageSrc} alt={`${label} photo ${i + 1}`} className="h-[106px] w-full" />
          </a>
        ))}
      </div>
    );
  };

  return (
    <>
      <PageBanner title={TITLE} />

      <section className="bg-[#f1f1f1] pb-[52px] pt-[35px]">
        <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
          <h2 className="text-[26px] font-bold leading-[34px] text-[#990066]">{TITLE}</h2>

          <div className="mt-[28px] flex flex-col gap-[20px] md:flex-row md:gap-[21px]">
            {/* tabs */}
            <ul className="flex shrink-0 flex-row flex-wrap gap-[6px] md:w-[227px] md:flex-col md:items-end md:gap-[6px]">
              {categories === null
                ? Array.from({ length: 3 }).map((_, i) => <li key={i} className="shimmer h-[30px] w-[180px] rounded-[4px]" />)
                : categories.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setSelected(c.id)}
                        aria-pressed={c.id === active}
                        className={`rounded-[4px] px-[7px] py-[6px] text-right text-[14px] leading-[18px] ${
                          c.id === active ? "bg-[#990066] text-white" : "text-black"
                        }`}
                      >
                        {c.label}
                      </button>
                    </li>
                  ))}
            </ul>

            {/* photos */}
            <div aria-busy={Boolean(loading)} className="min-h-[274px] flex-1 rounded-[6px] bg-white p-[13px] shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
              {renderPhotos()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
