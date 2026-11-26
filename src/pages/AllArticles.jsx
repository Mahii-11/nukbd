import { useEffect, useState } from "react";
import { Link } from "react-router";
import PageBanner from "../components/PageBanner";
import { Pagination } from "../components/ProgramRows";
import ArticlesSkeleton from "../loader/ArticlesSkeleton";
import { getNews } from "../services/api";
import { handleImgError } from "../utils/imageFallback";
import { snippet } from "../utils/text";

const TITLE = "News & Articles";
const TAGS = ["News and articles", "Press"];
const PER_PAGE = 5;

function Article({ a }) {
  const to = `/news/${a.slug}`;
  return (
    <article className="flex flex-col gap-[20px] md:flex-row md:gap-[61px]">
      <Link to={to} className="block h-[355px] w-full shrink-0 md:w-[347px]">
        <img src={a.thumb_image} onError={handleImgError} alt={a.title} className="h-full w-full object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col pt-[8px] md:min-h-[355px]">
        <h2 className="text-[19px] font-normal leading-[27px] text-magenta">
          <Link to={to}>{a.title}</Link>
        </h2>
        <p className="mt-[22px] text-justify text-[13px] leading-[26px] text-[#666]">{snippet(a.long_description, 240)}</p>
        {/* title/snippet কত লাইন হবে ঠিক নেই, তাই divider normal flow-তে থাকে (আগের মতো fixed position না) */}
        <div className="mt-[20px] border-t border-[#f1d6e6] pt-[14px]">
          <div className="flex items-center justify-between text-[17px] text-ink">
            <span className="flex gap-[20px]">
              {TAGS.map((t) => (
                <Link key={t} to="#">
                  {t}
                </Link>
              ))}
            </span>
            <span className="text-[13.5px] text-magenta">{a.date}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function AllArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        setLoading(true);
        setArticles(await getNews());
      } catch (error) {
        console.error("Error loading News & Articles", error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const pages = Math.max(1, Math.ceil(articles.length / PER_PAGE));
  const visible = articles.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changePage = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageBanner title={TITLE} />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[50px] px-4 pb-[118px] pt-[47px] xl:px-0">
        {loading ? <ArticlesSkeleton /> : visible.map((a) => <Article key={a.id} a={a} />)}
      </div>
      {!loading && pages > 1 && (
        <div className="pb-[103px]">
          <Pagination pages={pages} page={page} onChange={changePage} />
        </div>
      )}
    </>
  );
}
