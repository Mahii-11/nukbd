import { useState } from "react";
import { Link } from "react-router";
import Logo from "./Logo";
import { Search } from "./Icons";
import { navLinks, headerButtons, buttonLinks } from "../data/content";

const pill = "flex h-[29px] items-center justify-center whitespace-nowrap rounded-full bg-plum px-[14px] text-[10.5px] font-bold text-white";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="mx-auto flex h-[100px] w-full max-w-[1200px] items-center px-4 xl:px-0">
        <Logo field="header_logo" width={218} className="max-w-[170px] sm:max-w-none" />

        <nav className="ml-[60px] hidden items-center gap-[18px] lg:flex">
          {navLinks.map(({ label, to, children }) => (
            <div key={label} className="group relative flex h-[100px] items-center">
              <Link to={to} className="whitespace-nowrap text-[11px] font-bold uppercase text-magenta">
                {label}
              </Link>
              {children && (
                <ul className="invisible absolute left-0 top-[80px] w-[207px] translate-y-3 rounded-t-[4px] bg-magenta pb-[15px] pt-[16px] opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-all duration-300 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {children.map((c) => (
                    <li key={c.label} className="group/sub border-b border-white/70">
                      <Link to={c.to} className="block py-[10px] pl-[14px] pr-[4px] text-[11px] font-bold uppercase leading-[24px] text-white transition-colors duration-200 group-hover/sub:bg-white group-hover/sub:text-magenta">
                        {c.label}
                      </Link>
                      {c.children && (
                        <ul className="invisible absolute left-full top-[7px] w-[207px] translate-y-3 rounded-[4px] bg-magenta pb-[15px] pt-[16px] opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-all duration-300 ease-out group-hover/sub:visible group-hover/sub:translate-y-0 group-hover/sub:opacity-100">
                          {c.children.map((g) => (
                            <li key={g.label} className="border-b border-white/70">
                              <Link to={g.to} className="block py-[10px] pl-[14px] pr-[4px] text-[11px] font-bold uppercase leading-[24px] text-white transition-colors duration-200 hover:bg-white hover:text-magenta">
                                {g.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center lg:ml-auto lg:pl-[24px]">
          <button aria-label="Search" className="text-magenta">
            <Search className="h-[26px] w-[26px]" />
          </button>
          <div className="ml-[19px] hidden gap-[11px] lg:flex">
            {headerButtons.map((b) => (
              <Link key={b} to={buttonLinks[b] ?? "#"} className={pill}>
                {b}
              </Link>
            ))}
          </div>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="ml-4 flex h-9 w-9 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span className="h-0.5 w-6 bg-magenta" />
            <span className="h-0.5 w-6 bg-magenta" />
            <span className="h-0.5 w-6 bg-magenta" />
          </button>
        </div>
      </div>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 top-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <nav
        className={`fixed left-0 top-0 z-50 flex h-full w-[280px] max-w-[80vw] flex-col gap-3 overflow-y-auto bg-white px-4 py-4 shadow-[8px_0_20px_rgba(0,0,0,0.15)] transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button aria-label="Close menu" onClick={() => setOpen(false)} className="mb-2 self-end text-[24px] leading-none text-magenta">
          ×
        </button>
        {[
          ...navLinks.flatMap((l) => [
            l,
            ...(l.children ?? []).flatMap((c) => [
              { ...c, label: `– ${c.label}` },
              ...(c.children ?? []).map((g) => ({ ...g, label: `–– ${g.label}` })),
            ]),
          ]),
          ...headerButtons.map((label) => ({ label, to: buttonLinks[label] ?? "#" })),
        ].map((l) => (
          <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="text-[13px] font-bold uppercase text-magenta">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
