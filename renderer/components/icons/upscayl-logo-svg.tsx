import React from "react";

const UpscaylSVGLogo = ({ ...rest }) => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Upscale VIP Paifreelance" {...rest}>
    <defs>
      <linearGradient id="vipLogoBg" x1="16" y1="12" x2="240" y2="244" gradientUnits="userSpaceOnUse">
        <stop stopColor="#102B5B"/><stop offset="0.55" stopColor="#08142E"/><stop offset="1" stopColor="#240D3B"/>
      </linearGradient>
      <linearGradient id="vipLogoText" x1="45" y1="60" x2="210" y2="205" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF"/><stop offset="0.42" stopColor="#22D3EE"/><stop offset="1" stopColor="#D946EF"/>
      </linearGradient>
      <filter id="vipLogoGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <rect x="5" y="5" width="246" height="246" rx="48" fill="url(#vipLogoBg)" stroke="#22D3EE" strokeOpacity=".8" strokeWidth="4"/>
    <path d="M20 78L78 20M178 236L236 178" stroke="#D946EF" strokeOpacity=".8" strokeWidth="8"/>
    <path d="M33 181L76 75H108L151 181H118L109 156H75L66 181H33ZM85 129H99L92 108L85 129Z" fill="url(#vipLogoText)" filter="url(#vipLogoGlow)"/>
    <path d="M147 75H181C208 75 224 91 224 115C224 139 207 155 181 155H177V181H147V75ZM177 128H181C190 128 194 123 194 115C194 107 190 102 181 102H177V128Z" fill="url(#vipLogoText)" filter="url(#vipLogoGlow)"/>
    <text x="128" y="218" textAnchor="middle" fill="#EAFBFF" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="800" letterSpacing="3">PAIFREELANCE</text>
  </svg>
);
export default UpscaylSVGLogo;
