import { Link } from "react-router";
import PageBanner from "../components/PageBanner";
import { handleImgError } from "../utils/imageFallback";

const inkColor = "text-[#a63d8f]";
const bnFont = "[font-family:'Noto_Sans_Bengali',sans-serif]";
const serif = "[font-family:Times_New_Roman,Times,serif]";
const calibri = "[font-family:Calibri,Carlito,sans-serif]";

// **bold**, ~~italic~~, __bold italic underline__ segments; "\n" = line break
function Rich({ text }) {
  const lines = (t) =>
    t.split("\n").map((x, n) => (
      <span key={n}>
        {n > 0 && <br />}
        {x.split("^^").map((z, q) => (q % 2 ? <sup key={q}>{z}</sup> : z))}
      </span>
    ));
  return text.split("**").map((part, i) => {
    const inner = part.split("~~").map((x, j) => {
      const parts = x.split("__").map((y, k) => (k % 2 ? <u key={k}><em><strong>{y}</strong></em></u> : <span key={k}>{y.split("==").map((w, m) => (m % 2 ? <u key={m}><strong>{lines(w)}</strong></u> : <span key={m}>{lines(w)}</span>))}</span>));
      return j % 2 ? <em key={j}>{parts}</em> : <span key={j}>{parts}</span>;
    });
    return i % 2 ? <strong key={i}>{inner}</strong> : <span key={i}>{inner}</span>;
  });
}

function Block({ b, big }) {
  const f = `${b.font === "serif" ? serif : b.font === "calibri" ? calibri : ""} ${b.bn ? bnFont : ""}`;
  const fs = b.bn ? "text-[14px]" : b.font === "calibri" ? "text-[13px]" : "text-[12.5px]";
  const ink = b.black ? "text-black marker:text-[#a63d8f]" : inkColor;
  switch (b.t) {
    case "h":
      return (
        <h3
          className={`${f} ${ink} font-bold ${b.center ? "text-center" : ""} ${b.italic ? "italic" : ""} ${b.size === "xl" ? "text-[16.5px] leading-[26px]" : b.size === "lg" ? "text-[15px] leading-[24px]" : b.small ? (b.font === "calibri" ? "text-[14px] leading-[20px]" : "text-[12.5px] leading-[20px]") : "text-[14px] leading-[22px]"} ${
            b.indent ? "pl-[38px]" : ""
          } ${b.gapTop ? "mt-[30px]" : b.tight ? "mt-[16px]" : "mt-[18px]"}`}
        >
          {b.text}
        </h3>
      );
    case "p":
      return (
        <p className={`${f} ${ink} ${b.center ? "text-center" : "text-justify"} ${big ? "text-[15px] leading-[24.5px]" : `${fs} leading-[22px]`} ${b.gapTop ? "mt-[26px]" : b.loose ? "mt-[18px]" : b.tight ? "mt-0" : big ? "mt-[15px]" : "mt-[10px]"} ${b.pad ? "pl-[23px]" : ""}`}>
          <Rich text={b.text} />
        </p>
      );
    case "ul":
      return (
        <ul
          className={`${f} ${ink} mt-[10px] ${b.decimal ? "list-decimal" : b.square ? "list-[square]" : "list-disc"} ${
            big ? "ml-[41px] text-[15px] leading-[24.5px]" : `text-[12.5px] leading-[22px] ${b.compact ? "ml-[75px] space-y-[1px]" : "ml-[41px] space-y-[8px]"}`
          }`}
        >
          {b.items.map((it, i) =>
            typeof it === "string" ? (
              <li key={it} className="pl-[4px] text-justify">
                <Rich text={it} />
              </li>
            ) : (
              <li key={`${it.b}-${i}`} className="pl-[4px]">
                <strong>{it.b}</strong>
                <ul className="ml-[40px] list-[circle]">
                  {it.sub.map((x) => (
                    <li key={x} className="pl-[4px]">
                      {x}
                    </li>
                  ))}
                </ul>
              </li>
            ),
          )}
        </ul>
      );
    case "c":
      return <h3 className={`${b.sans ? "" : serif} ${ink} mb-[10px] mt-[20px] text-center font-bold ${b.size === "lg" ? "text-[15px] leading-[24px]" : "text-[13px] leading-[20px]"}`}>{b.text}</h3>;
    case "imgs":
      return (
        <div className="mt-[10px] flex" style={{ gap: b.gapPx ?? 0 }}>
          {b.seeds.map((s, i) => (
            <img
              key={s}
              src={`https://picsum.photos/seed/${s}/${b.widths[i] * 2}/${b.h * 2}`}
              alt=""
              className="min-w-0 object-cover"
              style={{ flex: b.widths[i], height: b.h }}
            />
          ))}
        </div>
      );
    case "casetable": {
      const cell = "border border-[#f9c9a6] px-[6px] py-[9px] text-center";
      return (
        <table className={`${f} ${inkColor} mt-[10px] w-full border-collapse text-[13px] leading-[22px]`}>
          <thead>
            <tr className="bg-[#f99747] font-bold text-white">
              <th rowSpan={2} className={`${cell} w-[9.5%]`}>
                SL
              </th>
              <th rowSpan={2} className={`${cell} w-[30%]`}>
                Months
              </th>
              <th rowSpan={2} className={`${cell} w-[20%]`}>
                No. Of Cases
              </th>
              <th colSpan={2} className={cell}>
                Status
              </th>
            </tr>
            <tr className="bg-[#fce8da] font-normal">
              <th className={cell}>Solved</th>
              <th className={cell}>On going</th>
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={r[0]} className={i % 2 ? "bg-[#fce8da]" : "bg-white"}>
                {r.map((c, j) => (
                  <td key={j} className={`${cell} ${j === 0 ? "font-bold" : ""}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-white">
              <td colSpan={3} className={`${cell} font-bold`}>
                Total
              </td>
              <td className={cell}>{b.total[0]}</td>
              <td className={cell}>{b.total[1]}</td>
            </tr>
          </tbody>
        </table>
      );
    }
    case "stdtable":
      return (
        <table className={`${inkColor} mt-[10px] w-full border-collapse border border-[#99f] text-[12.5px] leading-[22px]`}>
          <thead>
            <tr className="bg-[#ccf] font-bold">
              {b.head.map((h) => (
                <th key={h} className="border border-[#99f] px-[6px] py-[9px] text-center">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r) => (
              <tr key={r[0]} className="bg-[#cff]">
                <td className="w-[32%] border border-[#99f] px-[10px] py-[10px] text-center align-top">
                  {r[0].split("\n").map((x) => (
                    <p key={x} className="mb-[10px] last:mb-0">
                      {x}
                    </p>
                  ))}
                </td>
                <td className="border border-[#99f] px-[10px] py-[10px] text-justify align-top">
                  {r[1].split("\n").map((x) => (
                    <p key={x} className="mb-[10px] last:mb-0">
                      {x}
                    </p>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "table":
      return (
        <div className="mb-[10px] mt-[34px]">
          <p className={`${ink} mb-[10px] text-center text-[12.5px] font-bold italic`}>{b.caption}</p>
          <table className={`${ink} w-full border-collapse border border-[#555] text-[12.5px] leading-[22px]`}>
            <thead>
              <tr className="bg-[#cdbfdb] font-bold">
                {b.head.map((h) => (
                  <th key={h} className="w-1/2 border border-[#555] px-[6px] py-[15px] text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c) => (
                    <td key={c} className="border border-[#555] px-[6px] py-[15px]">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "ol":
      return (
        <ol className={`${f} ${ink} mt-[10px] ml-[14px] list-decimal text-[12.5px] leading-[22px]`}>
          {b.items.map((it) => (
            <li key={it.b} className="mb-[10px] pl-[4px] font-bold marker:font-normal">
              {it.b}
              {it.text && <p className="mt-[10px] pl-[10px] text-justify font-normal">{it.text}</p>}
              {it.sub && (
                <ul className="ml-[20px] mt-[10px] list-disc font-normal marker:text-[#a63d8f]">
                  {it.sub.map((x) => (
                    <li key={x} className="mb-[8px] pl-[4px]">
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      );
    case "media": {
      const photo = (
        <img
          src={`https://picsum.photos/seed/${b.seed}/${b.w * 2}/${b.h * 2}`}
          alt=""
          className={`${b.right ? "float-right ml-[8px]" : "float-left mr-[1px]"} object-cover`}
          style={{ width: b.w, height: b.h }}
        />
      );
      return (
        <div className={`${f} ${ink} mt-[10px] flow-root ${big ? "text-[15px] leading-[24.5px]" : `${fs} leading-[22px]`}`}>
          {b.paras.map((p, i) => {
            const [pre, post] = p.split("|||");
            return (
              <p key={p} className={`text-justify ${i ? "mt-[15px]" : ""}`}>
                {post === undefined ? (
                  <>
                    {i === 0 && photo}
                    <Rich text={p} />
                  </>
                ) : (
                  <>
                    <Rich text={pre} />
                    {photo}
                    <Rich text={post} />
                  </>
                )}
              </p>
            );
          })}
        </div>
      );
    }
    case "gallery":
      return (
        <div className="mb-[10px] mt-[10px] px-[14px]">
          {b.rows.map((r, i) => (
            <div key={i} className="mb-[25px] flex gap-[3px]">
              {r.map((g, j) => (
                <figure key={g.seed} style={{ flex: b.flex[i][j] }} className="min-w-0">
                  <img src={`https://picsum.photos/seed/${g.seed}/${b.flex[i][j] * 2}/${b.h * 2}`} alt="" className="w-full object-cover" style={{ height: b.h }} />
                  <figcaption className="mt-[2px] text-center font-[Calibri,Carlito,sans-serif] text-[10px] font-bold italic leading-[12px] text-black">{g.cap}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      );
    case "rule":
      return <hr className="mx-[14px] mt-[30px] border-t border-[#777]" />;
    case "cap":
      return (
        <p className={`${inkColor} italic ${b.dark ? "mb-[10px] mt-[6px] text-center font-[Calibri,Carlito,sans-serif] text-[12px] font-bold !text-black leading-[16px]" : b.bold ? "mb-[8px] mt-[40px] text-center text-[15px] font-bold leading-[24px]" : "mt-[8px] text-[11.5px] leading-[16px]"}`}>{b.text}</p>
      );
    case "grid":
      return (
        <table
          className={`${f} ${inkColor} mt-[10px] table-fixed border-collapse border ${b.compact ? "border-[#777] text-[12.5px] leading-[22px]" : "w-full border-black text-[14.5px] leading-[26px]"}`}
          style={b.compact ? { width: b.w, marginLeft: b.ml } : undefined}
        >
          <colgroup>
            {b.widths.map((w, i) => (
              <col key={i} style={{ width: w }} />
            ))}
          </colgroup>
          <thead>
            {b.head.map((r, i) => (
              <tr key={i} className="font-bold" style={{ background: b.headBg }}>
                {r.map((c) => (
                  <th key={c.t} rowSpan={c.rs} colSpan={c.cs} className={`border px-[10px] text-center ${b.compact ? "border-[#777] py-[10px]" : "border-black py-[11px]"}`}>
                    {c.t}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {b.rows.map((r, i) =>
              r.band ? (
                <tr key={i} style={{ background: b.bandBg }}>
                  <td colSpan={b.widths.length} className="border border-black px-[10px] py-[19px] text-center font-bold">
                    {r.band}
                  </td>
                </tr>
              ) : (
                <tr key={i}>
                  {(r.cells ?? r).map((c, j) => {
                    const o = typeof c === "string" ? { t: c } : c;
                    return (
                      <td
                        key={j}
                        rowSpan={o.rs}
                        colSpan={o.cs}
                        style={o.bg ? { background: o.bg } : undefined}
                        className={`border px-[10px] ${b.compact ? "border-[#777] py-[8px]" : "border-black py-[11px]"} ${b.valign === "mid" ? "align-middle" : "align-top"} ${b.align[o.cs ? 0 : j] ?? ""} ${o.bold ? "font-bold" : ""} ${o.i ? "italic" : ""}`}
                      >
                        {o.t.split("\n").map((x, q) => (
                          <p key={q} className="mb-[8px] last:mb-0">
                            <Rich text={x} />
                          </p>
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ),
            )}
          </tbody>
        </table>
      );
    case "img":
      return (
        <img
          src={`https://picsum.photos/seed/${b.seed}/1440/${b.h * 2}`}
          alt=""
          className="mt-[10px] max-w-full object-cover"
          style={{ height: b.h, width: b.w ?? "100%" }}
        />
      );
    case "gap":
      return <div style={{ height: b.small ? 12 : 30 }} />;
    default:
      return null;
  }
}

function PagerLink({ to, label, dir }) {
  const next = dir === "next";
  const circle = (
    <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full border border-magenta text-[11px] text-magenta">
      {next ? "❯" : "❮"}
    </span>
  );
  return (
    <Link to={to} className={`flex items-center gap-[10px] text-[12px] leading-[16px] ${next ? "text-right" : ""}`}>
      {!next && circle}
      <span>
        <span className="block text-black">{next ? "Next:" : "Previous:"}</span>
        <span className={`block ${inkColor}`}>{label}</span>
      </span>
      {next && circle}
    </Link>
  );
}

// Detail page of one NUK program / hospital: banner, title + subtitle, hero photo, content blocks, prev/next.
export default function ProgramDetail({ data }) {
  return (
    <>
      <PageBanner title={data.title} />

      <article className="mx-auto w-full max-w-[720px] px-4 pb-[100px] pt-[54px] xl:px-0">
        <h2 className="text-[26px] font-normal leading-[32px] text-black">{data.title}</h2>
        {data.sub && <p className="text-[20px] leading-[26px] text-[#a63d8f]">{data.sub}</p>}
        {data.image && (
          <img src={data.image} onError={handleImgError} alt={data.title} className="mt-[10px] h-auto w-full object-cover" style={{ aspectRatio: data.aspect ?? "720 / 377" }} />
        )}

        {/* data.html = API থেকে আসা (sanitize করা) rich text; না থাকলে static blocks */}
        {data.html !== undefined ? (
          <div className="rich-content" dangerouslySetInnerHTML={{ __html: data.html }} />
        ) : (
          data.blocks.map((b, i) => <Block key={i} b={b} big={data.big} />)
        )}

        <div className="mt-[34px] flex items-center justify-between">
          {data.prev ? <PagerLink dir="prev" {...data.prev} /> : <span />}
          {data.next ? <PagerLink dir="next" {...data.next} /> : <span />}
        </div>
      </article>
    </>
  );
}
