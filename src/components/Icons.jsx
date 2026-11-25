// Small inline SVG icons used across the NUK site.

const base = { viewBox: "0 0 24 24", "aria-hidden": true };

export const Phone = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.2a15 15 0 0 1-6.6-6.6l2.2-2.2c.3-.3.4-.7.2-1-.3-1.1-.5-2.3-.5-3.5 0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3.5c0-.6-.4-1-1-1z" />
  </svg>
);

export const Pin = ({ hole = "#c9188c", ...p }) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" />
    <circle cx="12" cy="9" r="2.6" fill={hole} />
  </svg>
);

export const Youtube = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path
      fillRule="evenodd"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z"
    />
  </svg>
);

export const Facebook = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M12 2a10 10 0 1 0 1.2 19.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.8 3.7-3.8 1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 12 2z" />
  </svg>
);

export const Instagram = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="2.2" {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" />
  </svg>
);

export const Twitter = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.5 4.7a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 18.4 11.6 11.6 0 0 0 8.3 20.2c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" />
  </svg>
);

export const Search = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
    <circle cx="10.5" cy="10.5" r="7" />
    <path d="M16 16l5 5" />
  </svg>
);

export const ChevronUp = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M6 15l6-6 6 6" />
  </svg>
);

const socials = [
  { name: "YouTube", Icon: Youtube },
  { name: "Facebook", Icon: Facebook },
  { name: "Instagram", Icon: Instagram },
  { name: "Twitter", Icon: Twitter },
];

// Row of social links. `box` styles each square, `icon` styles the glyph.
export function SocialLinks({ className = "", box, icon }) {
  return (
    <div className={`flex ${className}`}>
      {socials.map(({ name, Icon }) => (
        <a key={name} href="#" aria-label={name} className={`flex items-center justify-center ${box}`}>
          <Icon className={icon} />
        </a>
      ))}
    </div>
  );
}
