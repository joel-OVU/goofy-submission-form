import React from 'react';
import { Icon } from '../Icon/Icon';

export const PreviewOverlay: React.FC = () => {
  return (
    <>
      {/* Sticky Floating Unlicensed Banner */}
      <div className="fixed top-0 left-0 right-0 z-[9999] bg-gradient-to-r from-red-600/90 via-amber-600/90 to-red-600/90 backdrop-blur-md border-b border-red-500/30 text-white py-2 px-4 shadow-lg select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center text-xs md:text-sm font-semibold tracking-wide">
          <Icon name="lock" size={16} className="text-amber-200 animate-pulse shrink-0" />
          <span>DEVELOPMENT PREVIEW ACTIVE:</span>
          <span className="font-normal opacity-90 hidden sm:inline">This is an unlicensed draft for demonstration purposes.</span>
          <span className="font-bold underline decoration-amber-300 decoration-2">Production release pending </span>
          <Icon name="shield-alert" size={16} className="text-amber-200 shrink-0" />
        </div>
      </div>

      {/* Screen-Spanning Diagonal Watermark Grid */}
      <div 
        className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden select-none flex flex-col justify-between py-12 opacity-[0.04]"
        style={{ transform: 'rotate(-25deg) scale(1.15)' }}
      >
        {Array.from({ length: 8 }).map((_, rIdx) => (
          <div 
            key={rIdx} 
            className="flex whitespace-nowrap gap-16 text-3xl md:text-5xl font-black tracking-widest text-white font-mono"
            style={{
              transform: `translateX(${rIdx % 2 === 0 ? '-5%' : '5%'})`,
            }}
          >
            {Array.from({ length: 4 }).map((_, cIdx) => (
              <span key={cIdx}>
                UNLICENSED PREVIEW • PAYMENT PENDING • DRAFT ONLY
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};
