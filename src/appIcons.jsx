import { useId } from "react";

const SANS = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', 'Helvetica Neue', Arial, sans-serif";
const DAY_SHORT = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
const svgProps = { viewBox: "0 0 64 64", width: "100%", height: "100%", "aria-hidden": "true" };

export function CalendarIcon() {
  const d = new Date();
  return (
    <svg {...svgProps}>
      <rect width="64" height="64" fill="#ffffff" />
      <text x="32" y="16.5" textAnchor="middle" fontFamily={SANS} fontSize="11" fontWeight="600" fill="#ff3b30" letterSpacing=".7">
        {DAY_SHORT[d.getDay()]}
      </text>
      <text x="32" y="51" textAnchor="middle" fontFamily={SANS} fontSize="32" fontWeight="300" fill="#1c1c1e" letterSpacing="-1.2">
        {d.getDate()}
      </text>
    </svg>
  );
}

export function SettingsIcon() {
  const id = useId();
  const teeth = Array.from({ length: 12 });
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9a9ae" />
          <stop offset="1" stopColor="#6c6c71" />
        </linearGradient>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f7f9" />
          <stop offset="1" stopColor="#b4b4b9" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <g transform="translate(32 32)">
        {teeth.map((_, i) => (
          <rect key={i} x="-2.6" y="-22.5" width="5.2" height="9" rx="1.7" fill={`url(#${id}m)`} transform={`rotate(${i * 30})`} />
        ))}
        <circle r="17" fill={`url(#${id}m)`} />
        <circle r="8.6" fill={`url(#${id}bg)`} />
        <circle r="4" fill="#f4f4f6" />
      </g>
    </svg>
  );
}

export function DisponibleIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="1" stopColor="#f07c00" />
        </linearGradient>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffe9cc" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <path d="M25 25 V22 C25 20 26.5 18.5 28.5 18.5 H35.5 C37.5 18.5 39 20 39 22 V25" fill="none" stroke={`url(#${id}case)`} strokeWidth="3.4" strokeLinecap="round" />
      <rect x="12" y="24.5" width="40" height="26" rx="6.5" fill={`url(#${id}case)`} />
      <rect x="12" y="35.5" width="40" height="1.6" fill="rgba(180, 90, 0, 0.16)" />
      <circle cx="46" cy="45" r="10" fill="#2fd45f" stroke="#f78a1a" strokeWidth="2.6" />
      <path d="M41.4 45.1 L44.5 48.2 L50.6 42" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WeatherIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2fa8ff" />
          <stop offset="1" stopColor="#0a5fe0" />
        </linearGradient>
        <radialGradient id={`${id}sun`} cx=".38" cy=".34" r=".75">
          <stop offset="0" stopColor="#fff3a6" />
          <stop offset="1" stopColor="#ffd23f" />
        </radialGradient>
        <linearGradient id={`${id}cloud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9f2ff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <circle cx="23.5" cy="23.5" r="9.5" fill={`url(#${id}sun)`} />
      <g fill={`url(#${id}cloud)`}>
        <circle cx="29" cy="41.5" r="9.2" />
        <circle cx="39" cy="36.5" r="11" />
        <circle cx="47.5" cy="42.8" r="7.8" />
        <rect x="24" y="40.5" width="28" height="12" rx="6" />
      </g>
    </svg>
  );
}

export function FilesIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8e8ee" />
        </linearGradient>
        <linearGradient id={`${id}folder`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5ac8fa" />
          <stop offset="1" stopColor="#0a7cff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <path d="M11 23.5 C11 21.2 12.8 19.5 15 19.5 H25 L29.5 24 H49 C51.3 24 53 25.7 53 28 V43.5 C53 45.8 51.3 47.5 49 47.5 H15 C12.8 47.5 11 45.8 11 43.5 Z" fill={`url(#${id}folder)`} />
      <path d="M11.6 27.5 H52.4" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
    </svg>
  );
}

export function MusicIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4b6e" />
          <stop offset="1" stopColor="#fa1e3c" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <g fill="#ffffff">
        <ellipse cx="21.5" cy="45.5" rx="7" ry="5.3" transform="rotate(-18 21.5 45.5)" />
        <ellipse cx="43" cy="41" rx="7" ry="5.3" transform="rotate(-18 43 41)" />
      </g>
      <path d="M26.5 45.5 V20.5 L48 16 V41" fill="none" stroke="#ffffff" strokeWidth="4.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M26.5 20.5 L48 16 V23.2 L26.5 27.7 Z" fill="#ffffff" />
    </svg>
  );
}

export function ProjectsIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2bb9ff" />
          <stop offset="1" stopColor="#0a7cff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <g fill="none" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round">
        <path d="M18 47.5 L31.3 18.5" />
        <path d="M46 47.5 L32.7 18.5" />
        <path d="M23.2 37.5 H40.8" />
      </g>
    </svg>
  );
}

export function SafariIcon() {
  const id = useId();
  const ticks = Array.from({ length: 24 });
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#25a6ff" />
          <stop offset="1" stopColor="#0a66e8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <circle cx="32" cy="32" r="24" fill="#f5f9ff" />
      <circle cx="32" cy="32" r="22.6" fill="none" stroke="#d5e2f4" strokeWidth="1" />
      {ticks.map((_, i) => (
        <line key={i} x1="32" y1="10.5" x2="32" y2={i % 6 === 0 ? 14.5 : 12.5} stroke="#9db2cf" strokeWidth={i % 6 === 0 ? 1.4 : 0.8} strokeLinecap="round" transform={`rotate(${i * 15} 32 32)`} />
      ))}
      <g transform="rotate(45 32 32)">
        <polygon points="32,11 36.2,32 27.8,32" fill="#ff3b30" />
        <polygon points="32,53 36.2,32 27.8,32" fill="#c9ced8" />
      </g>
      <circle cx="32" cy="32" r="1.9" fill="#ffffff" />
    </svg>
  );
}

export function MessagesIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#64f57c" />
          <stop offset="1" stopColor="#0bcc3d" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <path d="M32 12.5 C19.6 12.5 9.5 21.4 9.5 32.5 C9.5 38.7 12.8 44.2 18.1 47.8 L16 53.5 L22.9 50 C25.7 50.9 28.8 51.4 32 51.4 C44.4 51.4 54.5 42.5 54.5 31.4 C54.5 20.3 44.4 12.5 32 12.5 Z" fill="#ffffff" />
    </svg>
  );
}

export function ContactIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f4f8" />
          <stop offset="1" stopColor="#c9c9cf" />
        </linearGradient>
        <linearGradient id={`${id}sil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e8e93" />
          <stop offset="1" stopColor="#5c5c61" />
        </linearGradient>
        <clipPath id={`${id}clip`}><circle cx="30.5" cy="32" r="19.5" /></clipPath>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <rect x="55" y="12" width="9" height="9" rx="2" fill="#ff9f0a" />
      <rect x="55" y="23" width="9" height="9" rx="2" fill="#30d158" />
      <rect x="55" y="34" width="9" height="9" rx="2" fill="#0a84ff" />
      <rect x="55" y="45" width="9" height="9" rx="2" fill="#ff453a" />
      <circle cx="30.5" cy="32" r="19.5" fill={`url(#${id}sil)`} />
      <g clipPath={`url(#${id}clip)`} fill="#ececf0">
        <circle cx="30.5" cy="27" r="6.4" />
        <path d="M17 49 C18.2 40.5 23.6 37.2 30.5 37.2 C37.4 37.2 42.8 40.5 44 49 Z" />
      </g>
    </svg>
  );
}

export function NotesIcon() {
  const id = useId();
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f3f3f0" />
        </linearGradient>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe14a" />
          <stop offset="1" stopColor="#ffc400" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}bg)`} />
      <rect width="64" height="19" fill={`url(#${id}top)`} />
      <rect y="19" width="64" height="1" fill="rgba(0,0,0,.08)" />
      <rect x="11" y="28.5" width="42" height="3" rx="1.5" fill="#d4d4d8" />
      <rect x="11" y="37.5" width="42" height="3" rx="1.5" fill="#d4d4d8" />
      <rect x="11" y="46.5" width="27" height="3" rx="1.5" fill="#d4d4d8" />
    </svg>
  );
}
