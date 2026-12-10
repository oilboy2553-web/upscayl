import React from "react";

const UpscaylSVGLogo = ({ ...rest }) => (
  <svg viewBox="0 0 620 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Upscale VIP Paifreelance" {...rest}>
    <defs>
      <linearGradient id="vipGlow" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#22D3EE"/><stop offset="0.52" stopColor="#3B82F6"/><stop offset="1" stopColor="#D946EF"/>
      </linearGradient>
      <filter id="vipShadow" x="-20%" y="-30%" width="140%" height="160%">
        <feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#vipShadow)">
      <rect x="5" y="12" width="96" height="96" rx="23" fill="#07152F" stroke="url(#vipGlow)" strokeWidth="4"/>
      <path d="M27 39H43L53 68L64 39H80L61 86H45L27 39Z" fill="url(#vipGlow)"/>
      <path d="M75 24L86 13L97 24" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round"/>
    </g>
    <text x="119" y="58" fill="#F8FAFC" fontFamily="Arial, sans-serif" fontSize="42" fontWeight="800" letterSpacing="-.8">UPSCALE <tspan fill="#22D3EE">VIP</tspan></text>
    <text x="122" y="94" fill="url(#vipGlow)" fontFamily="Arial, sans-serif" fontSize="27" fontWeight="700" letterSpacing="2">PAIFREELANCE</text>
  </svg>
);
export default UpscaylSVGLogo;
