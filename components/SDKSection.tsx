import React from 'react';
import { scenario } from '../data/scenario';
import { EvidenceBadge } from './EvidenceBadge';

export const SDKSection = () => {
  const sdk = scenario.simulation.batterySdk;

  return (
    <section className="py-16 relative font-mono" id="sdk-platform">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* CENTER COLUMN: Execution Graph */}
        <div className="col-start-1 col-end-2 min-w-0 pr-0 border-r border-border-light dark:border-border-dark flex flex-col">
          <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-eng-blue/10 text-eng-blue flex items-center justify-center font-mono font-medium text-xs lg:text-sm tracking-widest border border-eng-blue/20">L2</div>
              <div className="text-xs lg:text-sm font-semibold text-eng-blue uppercase tracking-[0.12em] font-inter">Platform SDKs</div>
            </div>
            <h2 className="text-5xl lg:text-6xl font-medium text-text-light dark:text-text-dark tracking-tight font-geist">Dynamic Simulation Handoff</h2>
          </div>
        </div>

        <p className="text-lg lg:text-xl text-text-light/80 dark:text-text-dark/80 mb-12 max-w-3xl leading-relaxed font-sans">
          The selected static architecture (L4/L3) is handed off to the L2 SDK Platform for high-fidelity dynamic validation. 
          While the Motor and Thermal SDKs are currently dormant, the Battery SDK actively runs a PyBaMM transient simulation to verify safety limits under load.
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Motor SDK (Dormant) */}
          <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-6 opacity-75 shadow-none transition-colors duration-200 rounded-none">
            <h3 className="text-sm lg:text-base font-semibold text-text-light dark:text-text-dark mb-4 flex justify-between items-center font-inter">
              Motor SDK
              <span className="text-xs lg:text-sm bg-bg-light dark:bg-bg-dark text-text-light/60 dark:text-text-dark/60 px-3 py-1 border border-border-light dark:border-border-dark uppercase tracking-[0.1em] transition-colors duration-200 rounded-none">Dormant</span>
            </h3>
            <p className="text-sm lg:text-base text-text-light/60 dark:text-text-dark/60 font-sans">Awaiting dynamic 2D electromagnetic integration.</p>
          </div>

          {/* Battery SDK (Live) */}
          <div className="bg-surface-light dark:bg-surface-dark border border-eng-green/30 p-6 shadow-none relative overflow-hidden transition-colors duration-200 rounded-none">
            <div className="absolute top-0 left-0 w-1 h-full bg-eng-green"></div>
            <h3 className="text-sm lg:text-base font-semibold text-text-light dark:text-text-dark mb-4 flex justify-between items-center font-inter">
              Battery SDK
              <span className="text-xs lg:text-sm bg-eng-green/10 text-eng-green px-3 py-1 uppercase tracking-[0.1em] border border-eng-green/30 transition-colors duration-200 rounded-none">Live</span>
            </h3>
            
            <div className="space-y-6">
              <div>
                <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.1em] mb-2 font-inter">Model</div>
                <div className="font-mono text-base lg:text-lg text-eng-blue">{sdk.model}</div>
              </div>
              
              <div>
                <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.1em] mb-2 font-inter">Inputs</div>
                <div className="flex flex-wrap gap-2">
                  {sdk.inputs.map(input => (
                    <span key={input} className="text-xs lg:text-sm bg-bg-light dark:bg-bg-dark text-text-light/80 dark:text-text-dark/80 px-3 py-1 border border-border-light dark:border-border-dark transition-colors duration-200 font-mono rounded-none">{input}</span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-border-light dark:border-border-dark transition-colors duration-200">
                <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.1em] mb-3 font-inter">Transient Bounds</div>
                {sdk.outputs.map(out => (
                  <div key={out.name} className="flex justify-between items-center mb-3">
                    <span className="text-sm lg:text-base text-text-light/80 dark:text-text-dark/80 font-sans">{out.name}</span>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-base lg:text-lg text-text-light dark:text-text-dark">{out.value}</span>
                      <span className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 font-inter">Limit: {out.limit}</span>
                      <EvidenceBadge status={out.status as any} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Thermal SDK (Dormant) */}
          <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-6 opacity-75 shadow-none transition-colors duration-200 rounded-none">
            <h3 className="text-sm lg:text-base font-semibold text-text-light dark:text-text-dark mb-4 flex justify-between items-center font-inter">
              Thermal SDK
              <span className="text-xs lg:text-sm bg-bg-light dark:bg-bg-dark text-text-light/60 dark:text-text-dark/60 px-3 py-1 border border-border-light dark:border-border-dark uppercase tracking-[0.1em] transition-colors duration-200 rounded-none">Dormant</span>
            </h3>
            <p className="text-sm lg:text-base text-text-light/60 dark:text-text-dark/60 font-sans">Awaiting transient thermal lumped-parameter network integration.</p>
          </div>
        </div>
        </div>

        {/* RIGHT COLUMN: Evidence & Source Rail */}
        <div className="col-start-2 col-end-3 min-w-0 pl-0 pt-16 flex flex-col gap-12">
          
          <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-8 text-sm lg:text-base relative shadow-md">
            <div className="text-xs lg:text-sm font-bold text-eng-blue tracking-widest uppercase mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-eng-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              SOURCE EVIDENCE
            </div>
            
            <div className="space-y-4 font-sans text-sm lg:text-base leading-relaxed text-text-light/70 dark:text-text-dark/70">
              <p className="font-bold text-eng-blue text-lg lg:text-xl">L2 Platform Controller</p>
              <p className="font-mono bg-[#0f1423] p-3 border border-border-light dark:border-border-dark">dispatch_sdk_evaluation()</p>
            </div>
            
            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark text-xs lg:text-sm space-y-3 font-mono">
              <div className="flex justify-between items-center text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">
                <span>EXECUTION ENVIRONMENT</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Docker (Transient)</span>
                <span>Isolated PyBaMM Image</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
