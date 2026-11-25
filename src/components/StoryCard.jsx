import { Link } from "react-router";
import Badge from "./Badge";

// Plum gradient card with a round badge poking out of the top corner (Our Story and Network pages).
// `side` = which side the badge sits on; text goes to the other side (right-aligned when the badge is on the right).
export default function StoryCard({ s }) {
  const right = s.side === "right";
  return (
    <section id={s.id} className="relative">
      <div
        className="relative rounded-[14px] bg-gradient-to-r from-[#7a1f5c] to-[#b32b63] px-6 pb-[39px] pt-[36px] text-white md:px-0"
        style={{ minHeight: s.minHeight }}
      >
        <Badge
          icon={s.icon}
          size={204}
          className={`absolute hidden md:flex ${right ? "right-[62px]" : "left-[62px]"}`}
          style={{ top: s.badgeTop }}
        />
        <div className={right ? "md:ml-[60px] md:mr-[338px] md:text-right" : "md:ml-[338px] md:mr-[47px]"}>
          <h2 className="mb-[16px] text-[22px] font-normal leading-[28px]">{s.title}</h2>
          {s.sub && <p className="text-[15px] font-bold leading-[24px]">{s.sub}</p>}
          {s.text && (
            <p className="text-[15px] leading-[24px]">
              {s.boldLead && <strong>{s.boldLead}</strong>}
              {s.text}
            </p>
          )}
          <Link
            to={s.to ?? "#"}
            className="mt-[16px] inline-flex h-[28px] w-[99px] items-center justify-center rounded-full border border-white text-[13px] leading-none"
          >
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}
