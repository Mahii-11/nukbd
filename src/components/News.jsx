import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getNews } from "../services/api";
import NewsSkeleton from "../loader/NewsSkeleton";
import { handleImgError } from "../utils/imageFallback";
import { snippet } from "../utils/text";

export default function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const data = await getNews();
        setNews(data.slice(0, 4));
      } catch (error) {
        console.error("Error loading News", error);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return (
    <section className="bg-[#f6f6f6] pt-[81px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
        <p className="text-center text-[16px] leading-[24px] text-[#b0147d]">Stay Connected</p>
        <h2 className="text-center text-[29px] font-bold uppercase leading-[36px] text-black">News &amp; Articles</h2>

        <div className="mt-[63px] grid gap-y-[53px] lg:grid-cols-2 lg:px-[10px]">
          {loading ? (
            <NewsSkeleton />
          ) : (
            news.map((n) => (
              <article key={n.id} className="flex flex-col gap-4 sm:flex-row sm:gap-[23px]">
                <img
                  src={n.thumb_image}
                  onError={handleImgError}
                  alt={n.title}
                  className="h-[157px] w-full shrink-0 object-cover sm:w-[278px]"
                />
                <div className="sm:w-[260px]">
                  <h3 className="line-clamp-2 text-[20px] font-normal leading-[29px] text-ink">{n.title}</h3>
                  <p className="mt-[3px] text-[13px] leading-[23px] text-[#777]">{snippet(n.long_description)}</p>
                  <Link
                    to={`/news/${n.slug}`}
                    className="mt-[10px] flex h-[24px] w-[89px] items-center justify-center rounded-full bg-plum text-[9.5px] font-bold uppercase text-white"
                  >
                    Read more
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* View All with a rule on either side (button sits right of centre, as on the live site) */}
      <div className="mt-[148px] flex items-center pb-[93px]">
        <span className="h-px flex-1 bg-[#c8c8c8]" />
        <Link
          to="/all-articles"
          className="mx-5 flex h-[56px] w-[107px] shrink-0 items-center justify-center rounded-full bg-plum text-[10.5px] font-bold uppercase text-white"
        >
          View all
        </Link>
        <span className="hidden h-px w-[324px] bg-[#c8c8c8] lg:block" />
        <span className="h-px flex-1 bg-[#c8c8c8] lg:hidden" />
      </div>
    </section>
  );
}
