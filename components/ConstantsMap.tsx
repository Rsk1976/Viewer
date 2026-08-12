import React from 'react';
import { scenario } from '../data/scenario';
import katex from 'katex';

export const ConstantsMap = () => {
  const renderMath = (math: string) => {
    return { __html: katex.renderToString(math, { throwOnError: false }) };
  };

  return (
    <section className="py-20 relative w-full" id="constants">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* Center alignment with execution spine */}
        <div className="col-start-1 col-end-2 min-w-0 pr-0 border-r border-border-light dark:border-border-dark flex flex-col">
          <h3 className="text-xs lg:text-sm font-semibold text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.12em] mb-8 font-inter self-start">Parametric Constants</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
            {scenario.physics.constants.map((c, i) => (
            <div key={i} className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-5 shadow-none hover:border-eng-blue transition-colors duration-200 rounded-none">
              <div className="flex justify-between items-start mb-4">
                <div className="w-8 font-mono text-eng-blue text-2xl lg:text-3xl" dangerouslySetInnerHTML={renderMath(c.symbol)} />
                <div className="bg-bg-light dark:bg-bg-dark text-text-light/60 dark:text-text-dark/60 text-[10px] lg:text-xs uppercase font-bold tracking-[0.1em] px-3 py-1 border border-border-light dark:border-border-dark font-mono transition-colors duration-200">
                  {c.source}
                </div>
              </div>
              
              <div className="mb-6">
                <div className="font-mono text-3xl lg:text-4xl font-medium text-text-light dark:text-text-dark">
                  {c.value} <span className="text-text-light/50 dark:text-text-dark/50 text-base lg:text-lg font-normal inline-block ml-1" dangerouslySetInnerHTML={renderMath(c.unit)} />
                </div>
                <div className="text-sm lg:text-base text-text-light/70 dark:text-text-dark/70 mt-2 font-sans">{c.purpose}</div>
              </div>
              
              <div className="pt-4 border-t border-border-light dark:border-border-dark border-dashed transition-colors duration-200">
                <div className="text-[10px] lg:text-xs font-semibold text-text-light/40 dark:text-text-dark/40 uppercase tracking-[0.1em] mb-1 font-inter">Reference</div>
                <div className="text-sm text-text-light/80 dark:text-text-dark/80 italic font-sans">{c.ref}</div>
              </div>
            </div>
          ))}
          </div>
        </div>

        {/* Empty right column */}
        <div className="col-start-2 col-end-3 min-w-0"></div>
      </div>
    </section>
  );
};
