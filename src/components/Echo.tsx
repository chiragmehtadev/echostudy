// Official Dash Echo photo: drop it in /public and set REAL_IMAGE = "/echo.png"
export const REAL_IMAGE = "";

const eye = "M42 60 Q42 50 56 50 H196 Q212 50 212 68 V108 Q212 152 168 152 H86 Q42 152 42 108 Z";
const lens = "M56 68 H194 Q200 68 200 76 V106 Q200 140 166 140 H88 Q56 140 56 106 Z";

export default function Echo({ className = "", tilt = 0 }: { className?: string; tilt?: number }) {
  const st = { transform: `rotate(${tilt}deg)` };
  if (REAL_IMAGE) return <img src={REAL_IMAGE} alt="Dash Echo smart glasses" className={className} style={st} />;
  const Half = () => (
    <g>
      <path d="M42 70 L10 76 Q4 77 4 84 V90 Q4 96 10 95 L42 90 Z" fill="url(#arm)" />
      <path d={eye} fill="url(#acet)" />
      <path d={eye} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1.2" />
      <path d={lens} fill="url(#lens)" />
      <path d="M70 76 L112 76 L84 138 L66 138 Z" fill="url(#glare)" opacity=".55" />
      <path d="M124 76 L136 76 L110 138 L98 138 Z" fill="url(#glare)" opacity=".3" />
      <path d="M58 53 H196" stroke="rgba(255,255,255,.28)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="46" cy="62" r="2.4" fill="#8b8e96" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 190" className={className} style={st} role="img" aria-label="Dash Echo smart glasses">
      <defs>
        <linearGradient id="acet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3c42" /><stop offset=".35" stopColor="#1b1c20" /><stop offset="1" stopColor="#0d0e10" /></linearGradient>
        <linearGradient id="arm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#15161a" /><stop offset="1" stopColor="#2a2c31" /></linearGradient>
        <linearGradient id="lens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d7d92" stopOpacity=".55" /><stop offset=".5" stopColor="#202a36" stopOpacity=".9" /><stop offset="1" stopColor="#0f141b" /></linearGradient>
        <linearGradient id="glare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="cam" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#7f9bff" /><stop offset=".4" stopColor="#1a2150" /><stop offset="1" stopColor="#05060c" /></radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <ellipse cx="240" cy="168" rx="190" ry="9" fill="#0b1020" opacity=".22" filter="url(#soft)" />
      <Half />
      <g transform="translate(480 0) scale(-1 1)"><Half /></g>
      <path d="M212 70 Q240 52 268 70" fill="none" stroke="#17181b" strokeWidth="13" strokeLinecap="round" />
      <path d="M214 66 Q240 50 266 66" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="58" cy="58" r="7.5" fill="#0a0a0c" stroke="#44464c" strokeWidth="1.6" /><circle cx="58" cy="58" r="4.6" fill="url(#cam)" /><circle cx="56.3" cy="56.4" r="1.2" fill="#fff" opacity=".8" />
      {[0, 1, 2].map((k) => <circle key={k} cx={414 + k * 8} cy="57" r="1.4" fill="#5b5d63" />)}
    </svg>
  );
}
