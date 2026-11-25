import { useEffect, useState } from "react";
import { slides } from "../data/content";

const arrow =
  "absolute top-1/2 z-10 flex h-[26px] w-[26px] -translate-y-1/2 items-center justify-center bg-black/45 text-[#c9188c]";

export default function Hero() {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[340px] w-full overflow-hidden bg-black sm:h-[547px]">
      {slides.map((s, n) => (
        <div
          key={s.title}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}
          style={{ backgroundImage: `url(${s.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/45" />
          <div className="absolute inset-x-0 top-[70%] -translate-y-1/2 px-4 text-center text-white">
            <h2 className="text-[26px] font-bold leading-[1.15] sm:text-[36px]">{s.title}</h2>
            <p className="mx-auto mt-[14px] max-w-[300px] text-[13px] font-bold leading-[22px] sm:max-w-[320px] sm:text-[14px]">{s.text}</p>
            <a
              href="#"
              className="mx-auto mt-[14px] flex h-[29px] w-[140px] items-center justify-center rounded-full bg-white/30 text-[10.5px] font-bold uppercase text-white"
            >
              Read more
            </a>
          </div>
        </div>
      ))}

      <button aria-label="Previous slide" onClick={() => go(i - 1)} className={`${arrow} left-[23px]`}>
        <svg viewBox="0 0 10 10" className="h-[9px] w-[9px] fill-current">
          <path d="M8 1v8L2 5z" />
        </svg>
      </button>
      <button aria-label="Next slide" onClick={() => go(i + 1)} className={`${arrow} right-[23px]`}>
        <svg viewBox="0 0 10 10" className="h-[9px] w-[9px] fill-current">
          <path d="M2 1v8l6-4z" />
        </svg>
      </button>
    </section>
  );
}
