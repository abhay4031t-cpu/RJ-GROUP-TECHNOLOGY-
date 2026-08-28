'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'full' | 'compact' | 'stacked' | 'emblem';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
  id?: string;
}

export function BrandLogo({
  variant = 'full',
  size = 'md',
  theme = 'light',
  showTagline = true,
  className = '',
  id = 'brand-logo',
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  // Dimension presets
  const sizeMap = {
    sm: { img: 36, text: 'text-base', subtext: 'text-[9px]', gap: 'gap-2.5' },
    md: { img: 44, text: 'text-lg sm:text-xl', subtext: 'text-[10px]', gap: 'gap-3' },
    lg: { img: 56, text: 'text-2xl', subtext: 'text-xs', gap: 'gap-3.5' },
    xl: { img: 72, text: 'text-3xl', subtext: 'text-sm', gap: 'gap-4' },
  };

  const currentSize = sizeMap[size];

  // SVG Fallback Emblem (Exact replica of the uploaded RJ GROUP logo)
  const renderVectorEmblem = (dim: number) => (
    <div
      style={{ width: dim, height: dim }}
      className="relative shrink-0 rounded-full bg-white flex items-center justify-center p-1 shadow-md border border-neutral-200"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Top/Left Black Arc */}
        <path
          d="M 50 140 A 75 75 0 1 1 150 45"
          stroke="#111111"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Golden Ribbon Swoosh */}
        <path
          d="M 28 150 Q 85 110 145 75 Q 175 60 178 95 Q 180 135 125 155 Q 70 175 40 145 Z"
          fill="url(#goldGradient)"
        />
        <path
          d="M 55 140 C 95 110 140 85 180 55"
          stroke="#C89B3C"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Serif R and J Monogram */}
        <text
          x="75"
          y="130"
          fontFamily="Times New Roman, Georgia, serif"
          fontSize="95"
          fontWeight="bold"
          fill="#111111"
          textAnchor="middle"
        >
          R
        </text>
        <text
          x="125"
          y="138"
          fontFamily="Times New Roman, Georgia, serif"
          fontSize="95"
          fontWeight="bold"
          fill="#111111"
          textAnchor="middle"
        >
          J
        </text>
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFC077" />
            <stop offset="50%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#9E7624" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );

  const isLight = theme === 'light';

  return (
    <div id={id} className={`flex items-center ${currentSize.gap} ${className}`}>
      {/* Visual Logo Mark / Badge */}
      <div className={`relative shrink-0 overflow-hidden rounded-full border ${isLight ? 'border-neutral-200 bg-white shadow-sm hover:border-[#155EEF]' : 'border-neutral-700/60 bg-white shadow-lg group-hover:border-neutral-500'} p-0.5 transition-colors`}>
        {!imageError ? (
          <Image
            src="/logo.png"
            alt="RJ GROUP Logo"
            width={currentSize.img}
            height={currentSize.img}
            className="rounded-full object-cover object-center"
            onError={() => setImageError(true)}
            priority
            referrerPolicy="no-referrer"
          />
        ) : (
          renderVectorEmblem(currentSize.img)
        )}
      </div>

      {/* Typography Label */}
      {variant !== 'emblem' && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-extrabold tracking-tight ${isLight ? 'text-[#101828]' : 'text-white'} ${currentSize.text} uppercase`}
            >
              RJ GROUP
            </span>
            <span className={`text-[9px] sm:text-[10px] font-mono tracking-wider font-bold px-1.5 py-0.5 rounded-md ${isLight ? 'text-[#155EEF] bg-[#EFF6FF] border border-[#DBEAFE]' : 'text-[#C9973E] border border-[#C9973E]/30 bg-[#C9973E]/10'}`}>
              TECH
            </span>
          </div>

          {showTagline && (
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`h-[1.5px] w-2.5 rounded-full ${isLight ? 'bg-[#C9973E]' : 'bg-[#C9973E]/60'}`} />
              <span
                className={`font-bold tracking-[0.18em] uppercase ${currentSize.subtext} ${isLight ? 'text-[#C9973E]' : 'text-[#DFC077]'}`}
              >
                Building Trust. Creating Value.
              </span>
              <span className={`h-[1.5px] w-2.5 rounded-full ${isLight ? 'bg-[#C9973E]' : 'bg-[#C9973E]/60'}`} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
