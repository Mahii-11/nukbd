import { Link } from "react-router";
import PageBanner from "../components/PageBanner";
import { Pagination } from "../components/ProgramRows";
import { allArticles as d } from "../data/allArticles";

// **bold** segments
function Rich({ text }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Article({ a }) {
  return (
    <article className="flex flex-col gap-[20px] md:flex-row md:gap-[61px]">
      <Link to="#" className="block h-[355px] w-full shrink-0 md:w-[347px]">
        <img src={a.image} alt="" className="h-full w-full object-cover" />
      </Link>
      <div className="relative min-w-0 flex-1 pt-[8px] md:min-h-[355px]">
        <h2 className="text-[19px] font-normal leading-[27px] text-magenta">
          <Link to="#">{a.title}</Link>
        </h2>
        <p className="mt-[22px] text-justify text-[13px] leading-[26px] text-[#666]">
          <Rich text={a.text} />
        </p>
        <div className="mt-[20px] border-t border-[#f1d6e6] pt-[14px] md:absolute md:inset-x-0 md:top-[122px] md:mt-0">
          <div className="flex items-center justify-between text-[17px] text-ink">
            <span className="flex gap-[20px]">
              {d.tags.map((t) => (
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
  return (
    <>
      <PageBanner title={d.title} />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[50px] px-4 pb-[118px] pt-[47px] xl:px-0">
        {d.items.map((a) => (
          <Article key={a.title} a={a} />
        ))}
      </div>
      <div className="pb-[103px]">
        <Pagination pages={d.pages} />
      </div>
    </>
  );
}
