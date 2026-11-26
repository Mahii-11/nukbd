import { useState } from "react";
import { Link } from "react-router";

const rule = "h-[2px] bg-plum";

// "—— READ MORE ——" row: long rule, pill, short rule.
export function ReadMoreRow({ to = "#" }) {
  return (
    <div className="mt-[36px] flex items-center gap-[10px]">
      <span className={`${rule} flex-1`} />
      <Link to={to} className="flex h-[40px] w-[121px] shrink-0 items-center justify-center rounded-full bg-plum text-[11px] font-bold uppercase text-white">
        Read more
      </Link>
      <span className={`${rule} w-[94px] shrink-0`} />
    </div>
  );
}

// Photo on the left (385x259), content on the right.
export function Row({ image, children }) {
  return (
    <article className="flex flex-col gap-4 sm:flex-row sm:gap-[23px]">
      <div className="h-[259px] w-full shrink-0 sm:w-[385px]">{image}</div>
      <div className="min-w-0 flex-1 pb-[20px]">{children}</div>
    </article>
  );
}

const titleCls = "pt-[1px] text-[19px] font-normal leading-[24px] text-ink";

// **bold** segments
function Rich({ text }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

// One program row: title, optional bold label, paragraphs, Read more.
// `serif` = Times face, `small` = 11.5px copy (as on the live list pages).
export function ProgramItem({ image, title, label, paras, to, serif, small }) {
  const text = `mt-[18px] text-justify text-[#666] ${small ? "text-[11.5px] leading-[24px]" : "text-[14px] leading-[24px]"} ${
    serif ? "[font-family:Times_New_Roman,Times,serif]" : ""
  }`;
  return (
    <Row image={<img src={image} alt={title} className="h-full w-full object-cover" />}>
      <h2 className={titleCls}>{title}</h2>
      {label && <p className="mt-[18px] text-[13px] font-bold leading-[20px] text-[#666]">{label}</p>}
      {paras.map((p, i) => (
        <p key={i} className={i === 0 && !label ? text : `${text} !mt-[10px]`}>
          <Rich text={p} />
        </p>
      ))}
      <ReadMoreRow to={to} />
    </Row>
  );
}

// page / onChange দিলে controlled (যেমন API ডেটার pagination), না দিলে নিজের state-এ চলে
export function Pagination({ pages, page: controlledPage, onChange }) {
  const [innerPage, setInnerPage] = useState(1);
  const page = controlledPage ?? innerPage;
  const setPage = (v) => {
    const next = typeof v === "function" ? v(page) : v;
    setInnerPage(next);
    onChange?.(next);
  };
  const circle = "flex h-[32px] w-[32px] items-center justify-center rounded-full text-[13px] leading-none";
  return (
    <nav className="flex items-center justify-center gap-[8px] text-magenta" aria-label="Pagination">
      <button aria-label="Previous page" onClick={() => setPage((p) => Math.max(1, p - 1))} className={`${circle} border border-magenta`}>
        ❮
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button key={n} onClick={() => setPage(n)} className={`${circle} ${n === page ? "bg-magenta text-white" : ""}`}>
          {n}
        </button>
      ))}
      <button aria-label="Next page" onClick={() => setPage((p) => Math.min(pages, p + 1))} className={`${circle} border border-magenta`}>
        ❯
      </button>
    </nav>
  );
}
