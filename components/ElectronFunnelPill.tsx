import React from 'react';

export const ElectronFunnelPill = ({ label }: { label: string }) => {
  return (
    <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 my-8">
      {/* Align with col-start-1 col-end-2 min-w-0 where the execution spine runs */}
      <div className="col-start-1 col-end-2 min-w-0 relative h-48 flex items-center justify-center overflow-hidden pr-0 border-r border-border-light dark:border-border-dark">
        {/* SVG Background for Paths and Animations */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="blur">
            <feGaussianBlur stdDeviation="1" />
          </filter>
        </defs>

        {/* Central Vertical Line (Top Half) */}
        <path
          d="M 50 0 L 50 50"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
        
        {/* Left Curved Line (Merge In) */}
        <path
          d="M 10 0 C 10 25, 50 25, 50 50"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />

        {/* Right Curved Line (Merge In) */}
        <path
          d="M 90 0 C 90 25, 50 25, 50 50"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />

        {/* Bottom Line (Exit) */}
        <path
          d="M 50 50 L 50 100"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />

        {/* Electron on Center Path */}
        <circle r="1.5" fill="#60a5fa" filter="url(#blur)">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 50 0 L 50 50" />
        </circle>
        <circle r="0.75" fill="#ffffff">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 50 0 L 50 50" />
        </circle>

        {/* Electron on Left Path */}
        <circle r="1.5" fill="#a78bfa" filter="url(#blur)">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 10 0 C 10 25, 50 25, 50 50" />
        </circle>
        <circle r="0.75" fill="#ffffff">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 10 0 C 10 25, 50 25, 50 50" />
        </circle>

        {/* Electron on Right Path */}
        <circle r="1.5" fill="#38bdf8" filter="url(#blur)">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 90 0 C 90 25, 50 25, 50 50" />
        </circle>
        <circle r="0.75" fill="#ffffff">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 90 0 C 90 25, 50 25, 50 50" />
        </circle>

        {/* Electron on Exit Path */}
        <circle r="1.5" fill="#10b981" filter="url(#blur)">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 50 50 L 50 100" />
        </circle>
        <circle r="0.75" fill="#ffffff">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 50 50 L 50 100" />
        </circle>
      </svg>

      {/* Pill Box */}
      <div className="relative z-10 bg-[#161b26] border border-white/10 px-5 py-2.5 flex items-center gap-3 text-xs lg:text-sm uppercase font-mono text-blue-200 tracking-widest shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        <span className="text-white/50">{'{ }'}</span>
        {label}
      </div>
      </div>
      {/* Empty right column to match layout */}
      <div className="col-span-4 min-w-0"></div>
    </div>
  );
};
