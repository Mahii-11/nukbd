import { useState } from "react";
import PageBanner from "../components/PageBanner";
import { donate as d } from "../data/donate";

const pink = "bg-[#ecc9dd]";
const plumText = "text-[#7c0a52]";

function BankIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-[132px] w-[132px]">
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="#b8296f" strokeWidth="3" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#b8296f" strokeWidth="1.5" />
      <g fill="#b8296f">
        <path d="M24 40L50 24l26 16z" />
        <rect x="24" y="42" width="52" height="4" />
        {[29, 40, 51, 62].map((x) => (
          <rect key={x} x={x} y="48" width="6" height="22" />
        ))}
        <rect x="22" y="72" width="56" height="4" />
        <rect x="19" y="77" width="62" height="3" />
      </g>
    </svg>
  );
}

// Rough stand-ins for the payment marks (no real logo files).
function GatewayLogo({ id }) {
  if (id === "bkash")
    return (
      <span className="flex items-center gap-[4px]">
        <span className="text-[20px] font-bold tracking-tight text-[#444]">bKash</span>
        <svg viewBox="0 0 32 28" className="h-[28px] w-[32px]">
          <path d="M16 2l14 7-6 5 4 12-12-6-12 6 4-12-6-5z" fill="#e2136e" />
        </svg>
      </span>
    );
  if (id === "nagad")
    return (
      <span className="flex items-center gap-[4px] text-[15px] font-bold text-[#e03a2f]">
        <span className="h-[18px] w-[26px] rounded-full border-[3px] border-[#f6921e] border-r-[#e03a2f]" />
        নগদ
      </span>
    );
  return (
    <span className="flex items-center">
      <span className="rounded-[2px] bg-white px-[3px] text-[11px] font-bold italic leading-[14px] text-[#1a1f71] ring-1 ring-[#ccc]">VISA</span>
      <span className="relative -ml-[2px] flex h-[16px] w-[26px] items-center">
        <span className="h-[16px] w-[16px] rounded-full bg-[#eb001b]" />
        <span className="-ml-[7px] h-[16px] w-[16px] rounded-full bg-[#f79e1b]/90" />
      </span>
    </span>
  );
}

export default function Donate() {
  const [mode, setMode] = useState(0);
  const [amount, setAmount] = useState("");
  const [gateway, setGateway] = useState("");

  const field = "h-[40px] w-full rounded-[7px] border-0 bg-white px-[12px] text-[14px] outline-none";

  return (
    <>
      <PageBanner title="Get Involved" crumb="Donate" />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[104px] pt-[48px] text-center xl:px-0">
        <p className="font-serif text-[17px] leading-[24px] text-[#9a1a66]">Stay Connected</p>
        <h2 className="font-serif text-[34px] leading-[40px] text-ink">Get Involved With</h2>

        <div className="mx-auto mt-[36px] max-w-[824px] text-left">
          <h3 className="ml-[16px] text-[22px] font-bold leading-[30px] text-black">Thank You For Supporting Nari Uddog Kendra</h3>
          <hr className="ml-[51px] mr-[41px] mt-[6px] border-t border-[#d9a5c4]" />

          {/* bank details */}
          <div className="mt-[28px] flex overflow-hidden rounded-[10px] border border-[#d9a5c4]">
            <div className="flex w-[130px] shrink-0 items-center justify-center bg-white sm:w-[207px]">
              <BankIcon />
            </div>
            <dl className={`${pink} flex-1 px-[28px] py-[21px] text-[15px] leading-[40px] sm:text-[17px] ${plumText}`}>
              {d.bank.map(([k, v]) => (
                <div key={k} className="flex">
                  <dt className="w-[100px] shrink-0 sm:w-[100px]">{k}</dt>
                  <dd>: {v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* donation form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto w-full max-w-[760px] rounded-b-[10px] bg-[#760046] px-[26px] pb-[44px] pt-[27px] sm:px-[26px]"
          >
            <div className="grid grid-cols-2 gap-x-[2px]">
              {d.modes.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(i)}
                  className={`h-[49px] text-[18px] ${
                    i === mode ? (i === 0 ? `${pink} ${plumText} ring-2 ring-[#4ade80]` : "bg-[#99005f] text-white") : i === 0 ? "bg-[#99005f] text-white" : `${pink} ${plumText}`
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="mt-[28px] flex flex-wrap justify-center gap-[34px]">
              {d.amounts.map((a) => (
                <button key={a} type="button" onClick={() => setAmount(String(a))} className={`${pink} ${plumText} h-[42px] w-[97px] rounded-[3px] text-[18px]`}>
                  {a} $
                </button>
              ))}
            </div>

            <div className={`${pink} ${plumText} mt-[28px] flex h-[42px] w-full max-w-[457px] items-center justify-center rounded-[3px] text-[18px]`}>Any Donation Amount</div>

            <div className={`${pink} mt-[28px] rounded-[7px] px-[16px] py-[14px]`}>
              {d.fields.map((f) => (
                <label key={f} className="mb-[8px] flex items-center last:mb-0">
                  <span className={`w-[155px] shrink-0 text-[14px] ${plumText}`}>{f}</span>
                  <input
                    className={field}
                    value={f === "Donation Amount" ? amount : undefined}
                    onChange={f === "Donation Amount" ? (e) => setAmount(e.target.value) : undefined}
                  />
                </label>
              ))}
            </div>

            <div className={`${pink} ${plumText} mt-[27px] flex h-[46px] w-[352px] max-w-full items-center justify-center rounded-[3px] text-[17px] font-bold`}>Payment Gateway</div>

            <div className={`${pink} mt-[27px] grid gap-[13px] rounded-[7px] p-[10px] sm:grid-cols-2`}>
              {d.gateways.map((g) => (
                <label key={g.id} className="flex h-[100px] cursor-pointer items-center rounded-[7px] bg-white pl-[19px]">
                  <input type="radio" name="gateway" checked={gateway === g.id} onChange={() => setGateway(g.id)} className="h-[14px] w-[14px] shrink-0" />
                  <span className="ml-[35px] flex flex-col items-start gap-[8px]">
                    <GatewayLogo id={g.id} />
                    <span className="text-[13px] text-[#666]">{g.label}</span>
                  </span>
                </label>
              ))}
            </div>

            <button type="submit" className={`${pink} ${plumText} mt-[28px] h-[46px] w-[183px] rounded-[3px] text-[17px] font-bold`}>
              Donate
            </button>

            <div className="mt-[28px] px-[7px] text-left font-serif text-[#ecc9dd]">
              <p className="text-[17px] underline">Declaration:</p>
              <p className="mt-[9px] text-[12.5px] leading-[22px]">{d.declaration}</p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
