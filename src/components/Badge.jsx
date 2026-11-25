// Round badge used on the story pages: thin magenta ring, white fill, pink disc with a line-art icon.

function BadgeIcon({ name }) {
  const plum = "#9a3a86";
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {name === "logo" && (
        <>
          <g fill="none" stroke="#8a3d78" strokeWidth="3.5">
            <ellipse cx="50" cy="50" rx="40" ry="22" transform="rotate(-12 50 50)" />
            <ellipse cx="50" cy="50" rx="33" ry="16" transform="rotate(-12 50 50)" fill="#fff" />
          </g>
          <text x="50" y="58" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="27" fill="#7c1f5b">
            nuk
          </text>
        </>
      )}
      {name === "target" && (
        <>
          <path d="M22 92l12-26M78 92L66 66" stroke="#8a2a6e" strokeWidth="7" strokeLinecap="round" />
          <circle cx="50" cy="48" r="34" fill={plum} />
          <circle cx="50" cy="48" r="25" fill="#f3d3ea" />
          <circle cx="50" cy="48" r="16" fill={plum} />
          <circle cx="50" cy="48" r="8" fill="#7c1f5b" />
          <path d="M50 48L78 20" stroke="#7c1f5b" strokeWidth="4" strokeLinecap="round" />
          <path d="M74 12l12-2-2 12-8-2z" fill="#e8a64a" />
        </>
      )}
      {name === "doc" && (
        <>
          <rect x="22" y="14" width="46" height="62" rx="2" fill="#d9a6d6" />
          <g stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
            <path d="M30 26h22M30 34h30M30 42h30M30 50h22" />
          </g>
          <circle cx="62" cy="52" r="8" fill="#7c1f5b" />
          <path d="M52 76v-8a10 10 0 0 1 20 0v8zM46 82h34" stroke="#7c1f5b" strokeWidth="5" strokeLinecap="round" fill="#7c1f5b" />
        </>
      )}
      {name === "bgwpa" && (
        <>
          <path d="M50 6L88 18V52Q88 80 50 95Q12 80 12 52V18Z" fill="#f6dcef" stroke="#9a3a86" strokeWidth="3" />
          <g fill="#fff" stroke="#8a2a6e" strokeWidth="2.5">
            <circle cx="38" cy="30" r="6" />
            <circle cx="62" cy="30" r="6" />
            <path d="M30 56V42a8 6 0 0 1 16 0v14zM54 56V42a8 6 0 0 1 16 0v14z" />
          </g>
          <text x="50" y="82" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="12" fill="#9a3a86">
            BGWPA
          </text>
        </>
      )}
      {name === "scib" && (
        <>
          <circle cx="50" cy="50" r="48" fill="#fff" stroke="#8b1a1a" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#8b1a1a" strokeWidth="1" />
          <path id="scibArc" d="M14 50a36 36 0 1 1 72 0a36 36 0 1 1-72 0" fill="none" />
          <text fontFamily="Arial" fontWeight="700" fontSize="9.5" fill="#b8860b" letterSpacing="1.2">
            <textPath href="#scibArc">SOCIAL COMPLIANCE INITIATIVE BANGLADESH</textPath>
          </text>
          <circle cx="50" cy="50" r="23" fill="#3d8fd6" />
          <path d="M34 60q10-18 24-20q8 4 4 12q-8 10-28 8z" fill="#f1d34a" opacity=".85" />
          <text x="50" y="57" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="24" fill="#1b4f8a">
            SCB
          </text>
        </>
      )}
      {name === "org" && (
        <>
          <circle cx="50" cy="26" r="9" fill="#d9a6d6" stroke={plum} strokeWidth="3" />
          <path d="M34 50a16 12 0 0 1 32 0z" fill="#d9a6d6" stroke={plum} strokeWidth="3" />
          <path d="M50 52v12M24 64h52M24 64v6M50 64v6M76 64v6" stroke={plum} strokeWidth="3" fill="none" />
          <g fill="#fff" stroke={plum} strokeWidth="3">
            <circle cx="24" cy="76" r="6" />
            <circle cx="50" cy="76" r="6" />
            <circle cx="76" cy="76" r="6" />
          </g>
        </>
      )}
    </svg>
  );
}

const PLAIN = ["scib"];

// `size` is the outer diameter in px; the pink disc and icon scale with it.
export default function Badge({ icon, size, className = "", style }) {
  const disc = Math.round(size * 0.627);
  const glyph = Math.round(size * 0.51);
  return (
    <div
      className={`flex items-center justify-center rounded-full border border-[#d35fa8] bg-white ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      {PLAIN.includes(icon) ? (
        <span style={{ width: size * 0.94, height: size * 0.94 }}>
          <BadgeIcon name={icon} />
        </span>
      ) : (
      <span
        className="flex items-center justify-center rounded-full bg-gradient-to-b from-[#fde9f4] to-[#f1b5da]"
        style={{ width: disc, height: disc }}
      >
        <span style={{ width: glyph, height: glyph }}>
          <BadgeIcon name={icon} />
        </span>
      </span>
      )}
    </div>
  );
}
