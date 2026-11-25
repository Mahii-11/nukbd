import { Link } from "react-router";
import PageBanner from "./PageBanner";
import Badge from "./Badge";

const copy = "text-justify text-[15px] leading-[25px] text-[#b03a93]";

// Detail page under "Our Story": banner, bordered card with a corner badge, then links to the sibling pages.
// `blocks` is a list of { label } (bold) or { text } (paragraph, "\n" = line break, optional bold `lead`) with an optional `mt` in px.
export default function StoryDetail({ title, icon, blocks, related }) {
  return (
    <>
      <PageBanner title={title} />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[102px] pt-[116px] xl:px-0">
        <article className="relative mx-auto w-full max-w-[793px] rounded-[13px] border border-[#d680b8] px-5 pb-[53px] pt-[82px] sm:px-[37px]">
          <Badge icon={icon} size={147} className="absolute -left-[73px] -top-[50px] hidden sm:flex" />
          <h2 className="text-center text-[28px] font-normal leading-[30px] text-[#a8398f]">{title}</h2>

          {blocks.map((b, i) =>
            b.label ? (
              <p key={i} className={`${copy} font-bold`} style={{ marginTop: b.mt ?? 0, textAlign: "left" }}>
                {b.label}
              </p>
            ) : (
              <p key={i} className={copy} style={{ marginTop: b.mt ?? 0 }}>
                {b.lead && <strong>{b.lead}</strong>}
                {b.text.split("\n").map((line, n) => (
                  <span key={n}>
                    {n > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            ),
          )}
        </article>

        <div className="mx-auto mt-[34px] grid max-w-[793px] grid-cols-1 justify-items-center gap-8 sm:grid-cols-3">
          {related.map((r) => (
            <Link key={r.label} to={r.to} className="flex flex-col items-center">
              <Badge icon={r.icon} size={142} />
              <span className="mt-[2px] text-[15px] font-bold leading-[20px] text-[#b0147d]">{r.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
