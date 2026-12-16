import { useId } from 'react';
// Illustrative placeholder bottle. Replace with product photography.
export default function Bottle({ color = '#B5FF57', dark = '#2a3d10', label = '', className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 320" className={className} role="img" aria-label={`VOLT NANO-MIT bottle illustration${label ? `, ${label}` : ''}`}>
      <defs>
        <linearGradient id={`b${id}`} x1="0" x2="1"><stop offset="0" stopColor="#1b1b1b" /><stop offset="0.45" stopColor="#2c2c2c" /><stop offset="1" stopColor="#101010" /></linearGradient>
        <linearGradient id={`l${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} /><stop offset="1" stopColor={dark} /></linearGradient>
      </defs>
      <rect x="62" y="14" width="76" height="46" rx="3" fill="#0c0c0c" stroke="#ffffff22" />
      {[72, 82, 92, 102, 112, 122].map((x) => <line key={x} x1={x} y1="18" x2={x} y2="56" stroke="#ffffff12" />)}
      <rect x="70" y="60" width="60" height="14" fill="#141414" />
      <rect x="34" y="74" width="132" height="232" rx="14" fill={`url(#b${id})`} stroke="#ffffff22" />
      <rect x="34" y="118" width="132" height="130" fill={`url(#l${id})`} />
      <path d="M108 128 90 168h14l-4 24 22-34h-14z" fill="#080808" opacity="0.85" />
      <text x="100" y="214" textAnchor="middle" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="22" fill="#080808" letterSpacing="3">VOLT</text>
      <text x="100" y="230" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="8.5" fill="#080808" letterSpacing="2">NANO-MIT</text>
      <text x="100" y="278" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fill="#ffffff99" letterSpacing="1.5">10 CAPSULES</text>
      <rect x="44" y="84" width="8" height="210" rx="4" fill="#ffffff" opacity="0.06" />
    </svg>
  );
}
