import React from 'react';

/* Illustrated, on-brand cover art for projects that have no public screenshot.
   Every piece is a 16:9 inline SVG so it scales crisply and matches the page theme. */

const Frame = ({ id, from, to, children, label }) => (
  <svg viewBox="0 0 640 360" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
      <linearGradient id={`${id}-ac`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#a78bfa" />
        <stop offset="1" stopColor="#22d3ee" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.45" />
        <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="360" fill={`url(#${id}-bg)`} />
    <circle cx="470" cy="90" r="190" fill={`url(#${id}-glow)`} />
    <g stroke="#ffffff" strokeOpacity="0.05">
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 56} y1="0" x2={i * 56} y2="360" />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 56} x2="640" y2={i * 56} />
      ))}
    </g>
    {children}
  </svg>
);

const Window = ({ x, y, w, h, title, id }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="16" fill="#0d0b1a" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.14" />
    <circle cx={x + 22} cy={y + 20} r="4.5" fill="#f87171" />
    <circle cx={x + 40} cy={y + 20} r="4.5" fill="#fbbf24" />
    <circle cx={x + 58} cy={y + 20} r="4.5" fill="#34d399" />
    {title && (
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fill="#9a9bb0" fontSize="11" fontFamily="Inter, sans-serif">
        {title}
      </text>
    )}
    <line x1={x} y1={y + 38} x2={x + w} y2={y + 38} stroke="#ffffff" strokeOpacity="0.08" />
  </g>
);

function Greeta() {
  const bars = [14, 28, 48, 30, 64, 40, 78, 52, 92, 60, 74, 42, 66, 34, 54, 26, 44, 20, 32, 16];
  return (
    <Frame id="gr" from="#150a2b" to="#1d1442" label="Greeta.ai voice generation interface">
      <Window x={70} y={52} w={500} h={256} title="greeta.ai / studio" />
      <rect x="96" y="106" width="150" height="14" rx="7" fill="#ffffff" fillOpacity="0.14" />
      <rect x="96" y="130" width="210" height="8" rx="4" fill="#ffffff" fillOpacity="0.07" />
      <rect x="96" y="148" width="180" height="8" rx="4" fill="#ffffff" fillOpacity="0.07" />
      {['IVR greeting', 'On-hold music', 'After-hours'].map((t, i) => (
        <g key={t}>
          <rect x="96" y={178 + i * 38} width="170" height="28" rx="14" fill={i === 0 ? '#8b5cf6' : '#ffffff'} fillOpacity={i === 0 ? 0.3 : 0.06} stroke={i === 0 ? '#a78bfa' : 'none'} />
          <text x="114" y={196 + i * 38} fill="#e9e9f2" fontSize="12" fontFamily="Inter, sans-serif">{t}</text>
        </g>
      ))}
      <g transform="translate(300 118)">
        <rect width="244" height="170" rx="14" fill="#ffffff" fillOpacity="0.04" stroke="#ffffff" strokeOpacity="0.1" />
        {bars.map((b, i) => (
          <rect key={i} x={16 + i * 11} y={78 - b / 2} width="6" height={b} rx="3" fill="url(#gr-ac)" />
        ))}
        <circle cx="122" cy="132" r="20" fill="url(#gr-ac)" />
        <path d="M116 123 L116 141 L132 132 Z" fill="#0d0b1a" />
        <rect x="16" y="156" width="212" height="4" rx="2" fill="#ffffff" fillOpacity="0.12" />
        <rect x="16" y="156" width="84" height="4" rx="2" fill="url(#gr-ac)" />
      </g>
    </Frame>
  );
}

function FranFinance() {
  const bars = [60, 84, 70, 108, 92, 128, 114];
  return (
    <Frame id="ff" from="#071a24" to="#14123a" label="FranFinance analytics dashboard">
      <Window x={70} y={46} w={500} h={268} title="franfinance / dashboard" />
      {[
        ['Revenue', '$1.2M', '+12%'],
        ['Net profit', '$248K', '+8%'],
        ['Locations', '42', ''],
      ].map(([l, v, d], i) => (
        <g key={l} transform={`translate(${94 + i * 156} 96)`}>
          <rect width="142" height="64" rx="12" fill="#ffffff" fillOpacity="0.05" stroke="#ffffff" strokeOpacity="0.1" />
          <text x="14" y="22" fill="#9a9bb0" fontSize="10" fontFamily="Inter, sans-serif">{l}</text>
          <text x="14" y="48" fill="#ffffff" fontSize="20" fontWeight="700" fontFamily="Space Grotesk, sans-serif">{v}</text>
          {d && <text x="128" y="48" textAnchor="end" fill="#34d399" fontSize="11" fontFamily="Inter, sans-serif">{d}</text>}
        </g>
      ))}
      <g transform="translate(94 176)">
        <rect width="270" height="118" rx="12" fill="#ffffff" fillOpacity="0.04" stroke="#ffffff" strokeOpacity="0.1" />
        {bars.map((b, i) => (
          <rect key={i} x={20 + i * 35} y={104 - b * 0.7} width="20" height={b * 0.7} rx="5" fill="url(#ff-ac)" fillOpacity={0.5 + i * 0.07} />
        ))}
        <path d="M20 84 C 60 60, 90 74, 130 48 S 200 40, 250 18" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="translate(378 176)">
        <rect width="170" height="118" rx="12" fill="#ffffff" fillOpacity="0.04" stroke="#ffffff" strokeOpacity="0.1" />
        <text x="14" y="22" fill="#9a9bb0" fontSize="10" fontFamily="Inter, sans-serif">AI insight</text>
        <rect x="14" y="34" width="140" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.16" />
        <rect x="14" y="50" width="118" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.1" />
        <rect x="14" y="66" width="130" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.1" />
        <rect x="14" y="88" width="86" height="18" rx="9" fill="#8b5cf6" fillOpacity="0.3" stroke="#a78bfa" />
        <text x="57" y="100.5" textAnchor="middle" fill="#e9e9f2" fontSize="9.5" fontFamily="Inter, sans-serif">QuickBooks · Xero</text>
      </g>
    </Frame>
  );
}

function ScanShield() {
  return (
    <Frame id="ss" from="#0b1626" to="#1b1140" label="ScanShield roof inspection and report">
      <g transform="translate(70 56)">
        <rect width="270" height="248" rx="18" fill="#0d0b1a" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.14" />
        <path d="M0 150 C 60 120, 110 170, 170 130 S 240 100, 270 118 L 270 230 a18 18 0 0 1 -18 18 H 18 a18 18 0 0 1 -18 -18 Z" fill="#22d3ee" fillOpacity="0.07" />
        <g stroke="#ffffff" strokeOpacity="0.1">
          <line x1="0" y1="90" x2="270" y2="110" />
          <line x1="80" y1="0" x2="110" y2="248" />
          <line x1="190" y1="0" x2="170" y2="248" />
        </g>
        <g transform="translate(78 78)">
          <path d="M60 24 L112 66 H100 V112 H20 V66 H8 Z" fill="#8b5cf6" fillOpacity="0.28" stroke="#a78bfa" strokeWidth="2" strokeLinejoin="round" />
          <rect x="50" y="82" width="20" height="30" rx="3" fill="#a78bfa" fillOpacity="0.5" />
        </g>
        <g transform="translate(176 40)">
          <path d="M16 0 C 7 0 0 7 0 16 C 0 28 16 44 16 44 S 32 28 32 16 C 32 7 25 0 16 0 Z" fill="#22d3ee" />
          <circle cx="16" cy="16" r="6" fill="#0d0b1a" />
        </g>
      </g>
      <g transform="translate(366 76)">
        <rect width="204" height="214" rx="16" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.18" />
        <text x="18" y="30" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">Roof report</text>
        <rect x="18" y="44" width="168" height="72" rx="10" fill="url(#ss-ac)" fillOpacity="0.22" />
        <path d="M30 100 L64 66 L88 88 L116 58 L170 104" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="18" y="130" width="140" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.2" />
        <rect x="18" y="146" width="168" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.1" />
        <rect x="18" y="162" width="120" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.1" />
        <rect x="18" y="182" width="74" height="18" rx="9" fill="#f87171" fillOpacity="0.2" stroke="#f87171" />
        <text x="55" y="194.5" textAnchor="middle" fill="#fecaca" fontSize="9.5" fontFamily="Inter, sans-serif">Hail damage</text>
      </g>
    </Frame>
  );
}

function MindRep() {
  const days = [1, 1, 1, 1, 0.6, 0, 0];
  return (
    <Frame id="mr" from="#12092a" to="#0b2a3a" label="MindRep mobile app">
      <g transform="translate(234 24)">
        <rect width="172" height="312" rx="28" fill="#0d0b1a" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
        <rect x="58" y="10" width="56" height="8" rx="4" fill="#ffffff" fillOpacity="0.14" />
        <text x="20" y="48" fill="#9a9bb0" fontSize="10" fontFamily="Inter, sans-serif">Today's rep</text>
        <text x="20" y="68" fill="#ffffff" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">Focus drill</text>
        <circle cx="86" cy="130" r="40" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="9" />
        <circle cx="86" cy="130" r="40" fill="none" stroke="url(#mr-ac)" strokeWidth="9" strokeLinecap="round" strokeDasharray="190 252" transform="rotate(-90 86 130)" />
        <text x="86" y="127" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="700" fontFamily="Space Grotesk, sans-serif">12</text>
        <text x="86" y="143" textAnchor="middle" fill="#9a9bb0" fontSize="9" fontFamily="Inter, sans-serif">day streak</text>
        {days.map((d, i) => (
          <circle key={i} cx={30 + i * 18.6} cy="198" r="6" fill={d === 1 ? '#22d3ee' : d > 0 ? '#8b5cf6' : '#ffffff'} fillOpacity={d === 0 ? 0.12 : 1} />
        ))}
        <rect x="20" y="222" width="132" height="34" rx="12" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.1" />
        <rect x="30" y="233" width="12" height="12" rx="6" fill="#8b5cf6" />
        <rect x="50" y="234" width="70" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.3" />
        <rect x="50" y="243" width="46" height="4" rx="2" fill="#ffffff" fillOpacity="0.12" />
        <rect x="20" y="266" width="132" height="30" rx="15" fill="url(#mr-ac)" />
        <text x="86" y="285" textAnchor="middle" fill="#0d0b1a" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">Start session</text>
      </g>
      <g transform="translate(70 96)" fill="#ffffff">
        <rect width="124" height="64" rx="14" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.12" />
        <text x="14" y="26" fillOpacity="0.55" fontSize="10" fontFamily="Inter, sans-serif">AI coach</text>
        <rect x="14" y="38" width="90" height="6" rx="3" fillOpacity="0.25" />
        <rect x="14" y="50" width="62" height="6" rx="3" fillOpacity="0.12" />
      </g>
      <g transform="translate(446 188)" fill="#ffffff">
        <rect width="124" height="64" rx="14" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.12" />
        <text x="14" y="26" fillOpacity="0.55" fontSize="10" fontFamily="Inter, sans-serif">Admin CMS</text>
        <rect x="14" y="38" width="90" height="6" rx="3" fillOpacity="0.25" />
        <rect x="14" y="50" width="70" height="6" rx="3" fillOpacity="0.12" />
      </g>
    </Frame>
  );
}

const art = { greeta: Greeta, franfinance: FranFinance, scanshield: ScanShield, mindrep: MindRep };

export default function ProjectArt({ name }) {
  const Art = art[name];
  return Art ? <Art /> : null;
}
