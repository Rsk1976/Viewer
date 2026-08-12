import React from 'react';
import { scenario } from '../data/scenario';
import { SourceCodeCard } from './SourceCodeCard';

export const L5OrchestratorView = () => {
  return (
    <section className="relative w-full mb-16 font-mono" id="l5-orchestrator">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-4">
        
        {/* CENTER COLUMN (Execution) */}
        <div className="col-start-1 col-end-2 min-w-0 flex flex-col items-center text-center">
          
          <div className="text-eng-blue font-bold tracking-[0.3em] uppercase text-lg mb-8 bg-[#0a0f1c] px-6 py-2 border border-eng-blue/30 shadow-[0_0_20px_rgba(47,128,237,0.15)] flex items-center gap-3">
            L5 ORCHESTRATOR
          </div>
          
          <div className="text-text-light/90 dark:text-text-dark/90 text-center mb-8 bg-surface-light dark:bg-surface-dark p-6 border border-border-light dark:border-border-dark min-w-[280px] shadow-md relative group w-full max-w-2xl">
            <div className="text-sm font-sans space-y-2 font-medium italic">
              "The <code className="bg-[#0a0f1c] px-2 py-1 font-mono text-xs border border-border-light/20 dark:border-border-dark/20 text-eng-blue">compute_ir()</code> function acts as the primary orchestrator for the entire L5 engine. It defines the physical machine bounds before triggering the catalogue search."
            </div>
          </div>

          <div className="w-full max-w-2xl mx-auto bg-surface-light/30 dark:bg-surface-dark/30 border border-border-light/50 dark:border-border-dark/50 p-6 flex flex-col items-center">
            
            <div className="bg-[#0a0f1c] border border-eng-blue/40 px-8 py-3 text-center mb-8 shadow-[0_0_25px_rgba(47,128,237,0.1)] w-full">
              <div className="font-bold text-eng-blue text-base mb-1">engine.py</div>
              <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.2em] font-bold">L5 Entry</div>
            </div>

            <div className="flex flex-col gap-4 w-full px-8 relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-light dark:bg-border-dark -ml-px z-0"></div>
              {scenario.physics.engine.orchestrates.map((step, i) => (
                <div key={i} className="flex justify-center relative z-10">
                  <div className="font-mono text-[11px] lg:text-xs text-text-light/80 dark:text-text-dark/80 bg-[#0a0f1c] border border-border-light dark:border-border-dark px-4 py-2 uppercase tracking-wide min-w-[200px] text-center">
                    {step}
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>

        {/* RIGHT COLUMN (Evidence & Output) */}
        <div className="col-start-2 col-end-3 min-w-0 relative flex flex-col justify-start">
          <SourceCodeCard file={scenario.physics.engine.file} func={scenario.physics.engine.function} />
          <div className="mt-6 border border-border-light dark:border-border-dark bg-[#0a0f1c] flex flex-col">
            <div className="bg-surface-light/30 dark:bg-surface-dark/30 border-b border-border-light/20 dark:border-border-dark/20 px-4 py-2 flex items-center justify-between">
              <span className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase font-bold">Orchestrator Output</span>
              <span className="text-eng-green bg-eng-green/10 px-2 py-0.5 text-[10px] tracking-wider border border-eng-green/20 font-bold">ACTUAL</span>
            </div>
            <div className="p-4">
              <div className="font-mono text-eng-blue font-bold text-base lg:text-lg text-center mb-3">PhysicsIR</div>
              <p className="text-xs lg:text-sm text-text-light/70 dark:text-text-dark/70 font-sans leading-relaxed text-center">
                The completely resolved engineering envelope containing all required physical forces, limits, and thermal bounds.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
