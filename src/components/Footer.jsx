import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ChevronUp, SocialLinks } from "./Icons";
import { Link } from "react-router";
import { footer, buttonLinks } from "../data/content";

const bodyText = "text-[13px] leading-[23px] text-[#8d8d8d]";

function Column({ heading, width, lines }) {
  // "Address: … Mobile: … Email: …" strings are split into one line per field
  const rows = typeof lines === "string" ? lines.split(/ (?=Mobile:|Email:)/) : lines;
  return (
    <div>
      <h4
        className="inline-block max-w-full border-b border-[#d33a9a] pb-[2px] text-[19px] font-bold leading-[27px] text-magenta"
        style={{ minWidth: width }}
      >
        {heading}
      </h4>
      <div className="mt-[10px]">
        {rows ? (
          rows.map((l) => (
            <p key={l} className={bodyText}>
              {buttonLinks[l] ? <Link to={buttonLinks[l]}>{l}</Link> : l}
            </p>
          ))
        ) : (
          <SocialLinks
            className="mt-[6px] gap-[18px]"
            box="h-[27px] w-[27px] rounded-[6px] bg-plum"
            icon="h-[15px] w-[15px] text-white"
          />
        )}
      </div>
    </div>
  );
}

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer>
      <div className="bg-[#f1f1f1] pb-[50px] pt-[76px]">
        <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
          <div className="flex items-center">
            <Logo width={240} />
            <span className="ml-[74px] mt-[22px] hidden h-px flex-1 bg-[#d0359a] lg:block" />
          </div>

          <div className="mt-[44px] grid gap-x-[0px] gap-y-[56px] sm:grid-cols-2 lg:grid-cols-[249px_307px_306px_1fr] lg:pl-[55px]">
            {footer.columns.map(([heading, width, lines]) => (
              <Column key={heading} heading={heading} width={width} lines={lines} />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-pink-bar py-[13px] text-center text-[11px] leading-[14px] text-white">{footer.copyright}</div>

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-10 right-7 z-40 flex h-[39px] w-[39px] items-center justify-center rounded-[4px] bg-[#ffc2e0] text-white transition-opacity ${
          showTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
