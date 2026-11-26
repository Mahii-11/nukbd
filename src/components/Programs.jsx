import { useEffect, useState } from "react";
import { Link } from "react-router";
import { previousPrograms } from "../data/content";
import { getNukPrograms } from "../services/api";
import ProgramsSkeleton from "../loader/ProgramsSkeleton";
import { handleImgError } from "../utils/imageFallback";

const readMore =
  "flex h-[26px] w-[116px] items-center justify-center rounded-full bg-plum text-[10.5px] font-bold uppercase text-white";

const card = "relative overflow-hidden rounded-[13px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]";

// list API অনেক ভারী, তাই card-এর দরকারি অংশটুকু browser-এ রেখে দেওয়া হয়:
// পরের বার সাথে সাথে দেখায়, আর পেছনে নতুন data এনে update করে।
const CARDS_KEY = "nuk-program-cards";

const readCards = () => {
  try {
    const cards = JSON.parse(localStorage.getItem(CARDS_KEY));
    return Array.isArray(cards) ? cards : [];
  } catch {
    return [];
  }
};

const saveCards = (list) => {
  try {
    const cards = list.map(({ id, title, slug, thumb_image }) => ({ id, title, slug, thumb_image }));
    localStorage.setItem(CARDS_KEY, JSON.stringify(cards));
  } catch {
    // storage বন্ধ বা ভর্তি — ignore
  }
};

// ছবি নামা পর্যন্ত shimmer, তারপর fade-in
function CardImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`h-[353px] w-full ${loaded ? "" : "shimmer"}`}>
      <img
        src={src}
        onLoad={() => setLoaded(true)}
        onError={handleImgError}
        alt={alt}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

export default function Programs() {
  const [programs, setPrograms] = useState(readCards);
  const [loading, setLoading] = useState(() => programs.length === 0);

  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const list = await getNukPrograms();
        setPrograms(list);
        saveCards(list);
      } catch (error) {
        console.error("Error loading NUK Programs", error);
      } finally {
        setLoading(false);
      }
    };

    loadPrograms();
  }, []);

  return (
    <section className="relative border-b border-[#d9a3c7] bg-[#e5e5e5] pb-[79px] pt-[76px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
        <h2 className="text-center text-[28px] font-bold uppercase leading-[34px] text-black">NUK Programs</h2>
        <p className="mt-[6px] text-center text-[15px] leading-[22px] text-[#b0147d]">Inclusive Programs for Sustainable Development</p>

        <div aria-busy={loading} className="mt-[44px] grid gap-[44px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[23px]">
          {loading ? (
            <ProgramsSkeleton />
          ) : (
            programs.map((p) => (
              <article key={p.id} className={`${card} h-[518px]`}>
                <CardImage key={p.thumb_image} src={p.thumb_image} alt={p.title} />
                <h3 className="px-4 pt-[30px] text-center text-[19px] font-bold leading-[27px] text-[#14213d]">{p.title}</h3>
                <Link to={`/nuk-programs/${p.slug}`} className={`${readMore} absolute bottom-[29px] left-1/2 -translate-x-1/2`}>
                  Read more
                </Link>
              </article>
            ))
          )}

          <article className={`${card} h-[502px]`}>
            <div className="grid h-[87px] grid-cols-3 gap-[2px]">
              {previousPrograms.thumbs.map((t) => (
                <img key={t} src={t} alt="" className="h-full w-full object-cover" />
              ))}
            </div>
            <h3 className="px-4 pt-[278px] text-center text-[19px] font-bold leading-[27px] text-[#14213d]">{previousPrograms.title}</h3>
            <Link to="/child/previous-programs" className={`${readMore} absolute bottom-[43px] left-1/2 -translate-x-1/2`}>
              Read more
            </Link>
          </article>
        </div>
      </div>

      {/* View All straddles the bottom edge of the section */}
      <Link
        to="/parent/nuk-programs"
        className="absolute bottom-0 left-1/2 z-10 flex h-[56px] w-[107px] -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-plum text-[10.5px] font-bold uppercase text-white lg:left-[calc(50%+290px)] lg:translate-x-0"
      >
        View all
      </Link>
    </section>
  );
}
