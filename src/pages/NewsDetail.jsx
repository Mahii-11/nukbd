import { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { Link, useParams } from "react-router";
import PageBanner from "../components/PageBanner";
import NewsDetailSkeleton from "../loader/NewsDetailSkeleton";
import { getNewsDetails } from "../services/api";
import { handleImgError } from "../utils/imageFallback";

const ink = "text-[#a63d8f]";
const circle =
  "mt-[4px] flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-[#a63d8f] text-[#a63d8f]";
const arrowIcon = "h-[22px] w-[14px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.5]";

// long_description আসে plain text হিসেবে: blank line = নতুন block।
// - ছোট, দাঁড়ি/কোলন ছাড়া লাইন → sub-heading
// - ":" দিয়ে শেষ হওয়া paragraph-এর পরের multi-line block → bullet list
//   (list-এর শেষ লাইনটা ৫+ শব্দের হলে সেটা পরের section-এর heading)
const isHeading = (t) => t.length < 70 && !t.includes("\n") && !/[.:]$/.test(t);

const toBlocks = (text) => {
  const raw = (text || "")
    .split(/(?:\r?\n){2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const blocks = [];
  raw.forEach((b, i) => {
    const lines = b.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const afterColon = /:$/.test(raw[i - 1] || "");

    if (afterColon && lines.length > 1) {
      let items = lines;
      let trailingHeading = null;
      if (lines[lines.length - 1].split(/\s+/).length >= 5 && i < raw.length - 1) {
        trailingHeading = lines[lines.length - 1];
        items = lines.slice(0, -1);
      }
      blocks.push({ type: "list", items });
      if (trailingHeading) blocks.push({ type: "heading", text: trailingHeading });
    } else if (isHeading(b)) {
      blocks.push({ type: "heading", text: b });
    } else {
      blocks.push({ type: "p", text: lines.join(" ") });
    }
  });
  return blocks;
};

const isHtml = (t) => /<\/?[a-z][\s\S]*>/i.test(t || "");

export default function NewsDetail() {
  const { slug } = useParams();
  const [news, setNews] = useState(null);
  const [prev, setPrev] = useState(null);
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const { item, prev: prevItem, next: nextItem } = await getNewsDetails(slug);
        setNews(item);
        setPrev(prevItem);
        setNext(nextItem);
      } catch (error) {
        console.error("Error loading News details", error);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, [slug]);

  // ব্যাকএন্ড HTML পাঠালে sanitize করে দেখাবে, plain text পাঠালে নিচের parser ব্যবহার হবে
  const html = useMemo(() => (isHtml(news?.long_description) ? DOMPurify.sanitize(news.long_description) : null), [news]);

  return (
    <>
      <PageBanner title={news?.title ?? "News & Articles"} />

      {loading ? (
        <NewsDetailSkeleton />
      ) : !news ? (
        <div className="mx-auto max-w-[950px] px-4 py-[80px] text-center text-[#666]">
          <p>Article not found.</p>
          <Link to="/all-articles" className="mt-4 inline-block text-magenta">
            ← Back to News &amp; Articles
          </Link>
        </div>
      ) : (
        <article className="mx-auto w-full max-w-[950px] px-4 pb-[90px] pt-[56px]">
          {news.date && (
            <span className="inline-flex h-[32px] items-center rounded-full bg-plum px-[30px] text-[14px] text-white">
              {news.date}
            </span>
          )}

          <h1 className="mt-[16px] font-serif text-[27px] font-normal leading-[39px] text-[#111]">{news.title}</h1>
          {news.sub_title && (
            <p className="mt-[2px] text-[24px] leading-[37px] text-magenta">{news.sub_title}</p>
          )}

          <img
            src={news.big_image || news.thumb_image}
            onError={handleImgError}
            alt={news.title}
            className="mt-[18px] block h-auto w-full"
          />

          {news.short_description && (
            <h2 className={`${ink} mt-[18px] text-[13px] font-bold leading-[22px]`}>{news.short_description}</h2>
          )}

          {html ? (
            <div className="rich-content" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <div className={`${ink} text-[13px]`}>
              {toBlocks(news.long_description).map((b, i) => {
                if (b.type === "heading")
                  return (
                    <h2 key={i} className="mt-[26px] text-[13px] font-bold leading-[22px]">
                      {b.text}
                    </h2>
                  );
                if (b.type === "list")
                  return (
                    <ul key={i} className="mt-[18px] ml-[41px] list-disc space-y-[1px] leading-[26px] marker:text-[#a63d8f]">
                      {b.items.map((it) => (
                        <li key={it} className="pl-[4px]">
                          {it}
                        </li>
                      ))}
                    </ul>
                  );
                return (
                  <p key={i} className="mt-[18px] text-justify leading-[26px]">
                    {b.text}
                  </p>
                );
              })}
            </div>
  
          )}

          {(prev || next) && (
            <div className="mt-[56px] flex items-start justify-between gap-6">
              {prev ? (
                <Link to={`/news/${prev.slug}`} className="flex items-start gap-[22px]">
                  <span className={circle}>
                    <svg viewBox="0 0 16 24" className={arrowIcon}>
                      <path d="M13 2L3 12l10 10" />
                    </svg>
                  </span>
                  <span className="max-w-[400px] font-serif text-[17px] leading-[32px] text-[#a63d8f]">
                    <span className="block text-black">Previous:</span>
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {next && (
                <Link to={`/news/${next.slug}`} className="flex items-start gap-[22px]">
                  <span className="max-w-[400px] text-right font-serif text-[17px] leading-[32px] text-[#a63d8f]">
                    <span className="block text-black">Next:</span>
                    {next.title}
                  </span>
                  <span className={circle}>
                    <svg viewBox="0 0 16 24" className={arrowIcon}>
                      <path d="M3 2l10 10L3 22" />
                    </svg>
                  </span>
                </Link>
              )}
            </div>
          )}
        </article>
      )}
    </>
  );
}
