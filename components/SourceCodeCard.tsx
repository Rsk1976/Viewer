import React from 'react';

export const SourceCodeCard = ({ file, func }: { file: string, func: string }) => {
  return (
    <div className="bg-[#0a0f1c] border border-eng-blue/30 p-6 shadow-md transition-colors duration-200">
      <div className="text-text-light/50 dark:text-text-dark/50 text-[11px] lg:text-xs mb-4 uppercase tracking-[0.15em] font-inter font-bold flex items-center gap-2">
        <svg className="w-4 h-4 text-eng-blue/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        ATMA Source Evidence
      </div>
      <div className="flex flex-col gap-4 font-mono">
        <div className="flex flex-col mb-1">
          <span className="text-text-light/40 dark:text-text-dark/40 text-[10px] lg:text-xs mb-1 uppercase tracking-widest">File</span>
          <span className="text-eng-blue break-all text-xs lg:text-sm font-bold">{`S:\\Takumi\\atma-internal\\${file}`}</span>
        </div>
        <div className="flex flex-col mt-2 pt-4 border-t border-border-light dark:border-border-dark border-dashed">
          <span className="text-text-light/40 dark:text-text-dark/40 text-[10px] lg:text-xs mb-1 uppercase tracking-widest">Function</span>
          <span className="text-text-light dark:text-text-dark text-xs lg:text-sm font-bold">{func}</span>
        </div>
      </div>
    </div>
  );
};
