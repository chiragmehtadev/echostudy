const ink = "#1d1d1f";
const hand = { fontFamily: "var(--hand)", fontSize: 24, fill: ink } as const;

export function Circuit({ mark = false }: { mark?: boolean }) {
  return (
    <svg viewBox="0 0 320 220" className="sketch" role="img" aria-label="Hand-drawn circuit with two resistors in parallel">
      <rect x="250" y="74" width="46" height="70" rx="12" className="hl" style={{ transform: mark ? "scaleX(1)" : "scaleX(0)" }} />
      <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 98 V40 H270 V80 L278 88 L262 100 L278 112 L262 124 L270 132 V180 H40 V112" />
        <path d="M190 40 V80 L198 88 L182 100 L198 112 L182 124 L190 132 V180" />
        <path d="M28 98 H52 M35 112 H45" />
        <path d="M92 28 L112 40 L92 52" strokeWidth="2.2" />
      </g>
      <text x="58" y="116" {...hand}>9V</text>
      <text x="204" y="112" {...hand}>R₁</text>
      <text x="284" y="112" {...hand}>R₂</text>
      <text x="118" y="30" {...hand}>I</text>
    </svg>
  );
}

export function List({ mark = false }: { mark?: boolean }) {
  const xs = [16, 116, 216];
  return (
    <svg viewBox="0 0 320 220" className="sketch" role="img" aria-label="Hand-drawn linked list of three nodes">
      <rect x="150" y="76" width="46" height="62" rx="12" className="hl" style={{ transform: mark ? "scaleX(1)" : "scaleX(0)" }} />
      <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {xs.map((x) => (
          <g key={x}>
            <rect x={x} y="84" width="84" height="46" rx="4" />
            <path d={`M${x + 52} 84 V130`} />
          </g>
        ))}
        <path d="M76 107 H116" />
        <path d="M176 107 H216" />
        <path d="M108 100 L116 107 L108 114 M208 100 L216 107 L208 114" />
        <path d="M58 58 V80 M52 72 L58 80 L64 72" />
      </g>
      <text x="36" y="114" {...hand}>A</text><text x="136" y="114" {...hand}>B</text><text x="236" y="114" {...hand}>C</text>
      <text x="38" y="50" {...hand}>head</text>
    </svg>
  );
}
