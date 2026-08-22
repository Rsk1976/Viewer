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

        {/* Vertical Data Pipeline Replacing Paragraphs */}
        <div className="w-full flex flex-col items-center mb-16 relative">
          {/* Node 1 */}
          <div className="bg-[#0a0f1c] border border-border-light/30 dark:border-border-dark/30 px-6 py-4 flex items-center justify-between w-full max-w-2xl shadow-lg z-10 rounded">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-eng-blue/10 border border-eng-blue/30 rounded flex items-center justify-center text-eng-blue">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>
              </div>
              <div>
                <div className="text-sm font-bold text-text-light dark:text-text-dark tracking-widest uppercase">Static Architecture</div>
                <div className="text-xs text-text-light/50 font-mono mt-0.5">M1 Motor + B1 Battery</div>
              </div>
            </div>
          </div>
          
          {/* Arrow */}
          <div className="h-10 border-l-2 border-dashed border-eng-blue/40 flex items-center justify-center">
            <div className="bg-bg-light dark:bg-bg-dark -ml-2 text-eng-blue/60 mt-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
          </div>
          
          {/* Node 2 */}
          <div className="bg-[#0a0f1c] border border-eng-blue/50 px-6 py-4 flex items-center justify-between w-full max-w-2xl shadow-[0_0_15px_rgba(47,128,237,0.15)] z-10 rounded mt-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-eng-blue/20 border border-eng-blue/50 rounded-full flex items-center justify-center text-eng-blue">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <div className="text-sm font-bold text-eng-blue tracking-widest uppercase">1D Longitudinal Physics</div>
                <div className="text-xs text-text-light/50 font-mono mt-0.5">Generates chaotic C-Rate profile</div>
              </div>
            </div>
          </div>
          
          {/* Arrow */}
          <div className="h-10 border-l-2 border-dashed border-eng-green/40 flex items-center justify-center">
            <div className="bg-bg-light dark:bg-bg-dark -ml-2 text-eng-green/60 mt-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
          </div>
          
          {/* Node 3 */}
          <div className="bg-[#0a0f1c] border border-eng-green/50 px-6 py-4 flex items-center justify-between w-full max-w-2xl shadow-[0_0_15px_rgba(39,174,96,0.15)] z-10 rounded mt-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-eng-green/20 border border-eng-green/50 rounded flex items-center justify-center text-eng-green">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
              </div>
              <div>
                <div className="text-sm font-bold text-eng-green tracking-widest uppercase">PyBaMM Docker SDK</div>
                <div className="text-xs text-text-light/50 font-mono mt-0.5">Chen2020 Electrochemistry (Thermally Safe)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16 w-full bg-[#0a0f1c] border border-eng-green/30 rounded-md overflow-hidden shadow-[0_0_30px_rgba(39,174,96,0.1)]">
          <div className="bg-eng-green/10 border-b border-eng-green/30 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-eng-green animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              <span className="font-mono text-eng-green font-bold text-sm tracking-widest">L2 DYNAMIC ORCHESTRATOR</span>
            </div>
            <div className="flex gap-2">
              <span className="bg-eng-green text-[#0a0f1c] px-2 py-0.5 text-[10px] font-bold font-mono tracking-widest">LIVE</span>
            </div>
          </div>
          
          <div className="p-6 font-mono text-xs lg:text-sm text-gray-300 space-y-2">
            <div className="flex gap-4">
              <span className="text-gray-500">[0.000s]</span>
              <span><span className="text-blue-400">INFO</span> Initializing ATMA 1D Longitudinal Physics Engine...</span>
            </div>
            <div className="flex gap-4">
              <span className="text-gray-500">[0.042s]</span>
              <span><span className="text-blue-400">INFO</span> Selected Architecture: M1 Motor (5.0kW) + B1 Battery (2.5kWh)</span>
            </div>
            <div className="flex gap-4">
              <span className="text-gray-500">[0.105s]</span>
              <span><span className="text-blue-400">INFO</span> Generating Drive Cycle C-rate profile [City Delivery 3% Grade]...</span>
            </div>
            
            <div className="my-4 border-l-2 border-dashed border-gray-600 pl-4 py-2">
              <div className="text-pink-400 font-bold mb-1">&gt; docker run --rm -v /tmp/c_rate.csv:/data atma/pybamm-spm:latest</div>
              <div className="text-gray-400">Pulling image... OK</div>
              <div className="text-gray-400">Booting Single Particle Model (Chen2020)...</div>
              <div className="text-eng-green mt-1">✓ Solving electrochemistry for 3600 timesteps...</div>
            </div>
            
            <div className="flex gap-4">
              <span className="text-gray-500">[4.210s]</span>
              <span><span className="text-eng-green font-bold">SUCCESS</span> Transient bounds verified. No thermal runaway detected.</span>
            </div>
          </div>
        </div>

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
          
          <div className="mt-2 space-y-8">
            {/* 1D Vehicle Dynamics Math */}
            <div className="border border-eng-blue/30 bg-[#0a0f1c] relative overflow-hidden shadow-lg">
              <div className="absolute top-0 left-0 w-1 h-full bg-eng-blue"></div>
              <div className="p-6 relative z-10">
                <div className="text-[10px] text-eng-blue font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  1D Vehicle Dynamics
                </div>
                
                <h4 className="text-sm font-semibold text-text-light dark:text-text-dark mb-4">Tractive Force Equilibrium</h4>
                
                <div className="bg-[#0f1423] p-4 border border-border-light/20 dark:border-border-dark/20 flex flex-col items-center justify-center mb-4 gap-2">
                  <div className="font-serif text-base lg:text-lg text-text-light dark:text-text-dark italic text-center w-full">
                    F<sub className="text-xs">tract</sub> = F<sub className="text-[10px]">roll</sub> + F<sub className="text-[10px]">aero</sub> + F<sub className="text-[10px]">grade</sub> + F<sub className="text-[10px]">accel</sub>
                  </div>
                  <div className="w-full border-t border-border-light/20 dark:border-border-dark/20 my-1"></div>
                  <div className="font-serif text-[11px] lg:text-xs text-text-light/80 dark:text-text-dark/80 italic text-center leading-loose w-full break-words">
                    = (mgC<sub className="text-[8px]">r</sub>) + (½ρv²C<sub className="text-[8px]">d</sub>A) + (mg·sinθ) + (ma)
                  </div>
                </div>
                
                <p className="text-xs text-text-light/70 dark:text-text-dark/70 leading-relaxed font-sans">
                  The <code className="text-eng-blue bg-eng-blue/10 px-1 rounded">orchestrator.py</code> calculates the instantaneous mechanical load at every second of the drive cycle (accounting for hills, drag, and mass). This mechanical load is translated into an electrical C-rate demand.
                </p>
              </div>
            </div>

            {/* PyBaMM SPM Math */}
            <div className="border border-eng-green/30 bg-[#0a0f1c] relative overflow-hidden shadow-lg">
              <div className="absolute top-0 left-0 w-1 h-full bg-eng-green"></div>
              <div className="p-6 relative z-10">
                <div className="text-[10px] text-eng-green font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                  PyBaMM Electrochemistry
                </div>
                
                <h4 className="text-sm font-semibold text-text-light dark:text-text-dark mb-4">Single Particle Model (SPM)</h4>
                
                <div className="bg-[#0f1423] p-4 border border-border-light/20 dark:border-border-dark/20 flex flex-col items-center justify-center mb-4 gap-3">
                  <div className="w-full">
                    <div className="text-[9px] text-text-light/50 font-mono mb-1 text-center">Fick's Law of Diffusion (Spherical)</div>
                    <div className="font-serif text-sm lg:text-base text-text-light dark:text-text-dark italic text-center">
                      <span className="text-eng-green">∂c<sub className="text-[10px]">s</sub> / ∂t</span> = (1/r²) ∂/∂r (r² D<sub className="text-[10px]">s</sub> ∂c<sub className="text-[10px]">s</sub> / ∂r)
                    </div>
                  </div>
                  <div className="w-full border-t border-border-light/20 dark:border-border-dark/20 my-1"></div>
                  <div className="w-full">
                    <div className="text-[9px] text-text-light/50 font-mono mb-1 text-center">Butler-Volmer Kinetics</div>
                    <div className="font-serif text-xs lg:text-sm text-text-light/80 dark:text-text-dark/80 italic text-center break-words">
                      j = i<sub className="text-[8px]">0</sub> [exp(α<sub className="text-[8px]">a</sub>Fη/RT) - exp(-α<sub className="text-[8px]">c</sub>Fη/RT)]
                    </div>
                  </div>
                </div>
                
                <p className="text-xs text-text-light/70 dark:text-text-dark/70 leading-relaxed font-sans">
                  The Docker container runs PyBaMM, which solves these partial differential equations at every timestep to mathematically guarantee that internal cell lithium concentration (<code className="text-eng-green">c_s</code>) and voltage do not exceed safety thresholds.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
