"use client";
import React, { useState, useEffect } from 'react';
import { scenario } from '../data/scenario';

export const MassConvergence = () => {
  const data = scenario.physics.massConvergence;
  const [currentIteration, setCurrentIteration] = useState(0);

  useEffect(() => {
    // Loop through the actual iterations
    const timer = setInterval(() => {
      setCurrentIteration(prev => {
        if (prev >= data.iterations.length) return 0;
        return prev + 1;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [data.iterations.length]);

  return (
    <section className="relative font-mono" id="mass-convergence">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* CENTER COLUMN: Execution Graph */}
        <div className="col-start-1 col-end-2 min-w-0 flex flex-col items-center relative">
          
          <div className="border border-border-light dark:border-border-dark px-10 py-3 mb-12 bg-surface-light dark:bg-surface-dark tracking-widest text-sm uppercase shadow-md z-10">
            MASS LOOP ↻
          </div>

          <div className="flex justify-center w-full relative z-10">
            
            {/* SVG Background Loop */}
            <div className="absolute inset-0 pointer-events-none z-0 flex justify-center w-full h-full">
              <svg width="100%" height="100%" className="overflow-visible" style={{ minHeight: '500px' }}>
                <defs>
                  <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
                    <polygon points="0 0, 6 3, 0 6" fill="rgba(47,128,237,0.4)" />
                  </marker>
                </defs>
                <path id="returnPath" d="M 40% 85% Q 15% 85% 15% 50% Q 15% 15% 45% 15%" fill="none" stroke="rgba(47,128,237,0.2)" strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowhead)" />
                <text className="text-[9px] fill-eng-blue/60 tracking-widest uppercase font-mono" dy="-5">
                  <textPath href="#returnPath" startOffset="30%">
                    Update M₀ and Recalculate
                  </textPath>
                </text>
                <circle r="3" fill="#38bdf8" filter="drop-shadow(0 0 4px #38bdf8)">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M 40% 85% Q 15% 85% 15% 50% Q 15% 15% 45% 15%" />
                </circle>
              </svg>
            </div>
            
            <div className="flex flex-col items-center w-full max-w-sm relative z-10">
              
              <div className="text-xl font-bold font-sans tracking-tight bg-[#0a0f1c] px-4 py-1">M₀</div>
              <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-4 bg-[#0a0f1c] px-2">Initial Vehicle Mass Estimate</div>
              
              <div className="h-6 w-px bg-eng-blue/30 mb-4 relative">
                <div className="absolute inset-0 bg-eng-blue/50 w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>
              
              <div className={`w-full text-center border px-8 py-5 mb-2 transition-all duration-500 shadow-md ${
                currentIteration > 0 && currentIteration <= data.iterations.length 
                  ? 'border-eng-blue bg-[#0a0f1c] text-eng-blue shadow-[0_0_20px_rgba(47,128,237,0.3)] border-l-4 border-l-eng-blue scale-105' 
                  : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark scale-100'
              }`}>
                <div className="font-bold tracking-widest text-sm uppercase mb-1">Motor Sizing</div>
                <div className={`text-[10px] uppercase tracking-wide ${currentIteration > 0 && currentIteration <= data.iterations.length ? 'text-eng-blue/70' : 'text-text-light/40 dark:text-text-dark/40'}`}>Calculate Motor Mass</div>
              </div>
              
              <div className="h-6 w-px bg-eng-blue/30 mb-4 relative">
                <div className="absolute inset-0 bg-eng-blue/50 w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>
              
              <div className={`w-full text-center border px-8 py-5 mb-2 transition-all duration-500 shadow-md ${
                currentIteration > 0 && currentIteration <= data.iterations.length 
                  ? 'border-eng-blue bg-[#0a0f1c] text-eng-blue shadow-[0_0_20px_rgba(47,128,237,0.3)] border-l-4 border-l-eng-blue scale-105' 
                  : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark scale-100'
              }`}>
                <div className="font-bold tracking-widest text-sm uppercase mb-1">Battery Sizing</div>
                <div className={`text-[10px] uppercase tracking-wide ${currentIteration > 0 && currentIteration <= data.iterations.length ? 'text-eng-blue/70' : 'text-text-light/40 dark:text-text-dark/40'}`}>Calculate Battery Mass</div>
              </div>

              <div className="h-6 w-px bg-eng-blue/30 mb-4 relative mt-2">
                <div className="absolute inset-0 bg-eng-blue/50 w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>

              <div className="text-xl font-bold font-sans tracking-tight bg-[#0a0f1c] px-4 py-1">M₁</div>
              <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-4 bg-[#0a0f1c] px-2">Calculated Vehicle Mass</div>

              <div className="h-6 w-px bg-eng-blue/30 mb-4 relative">
                <div className="absolute inset-0 bg-eng-blue/50 w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>

              <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark px-6 py-2 mb-2">
                <div className="text-[11px] tracking-widest text-text-light/50 dark:text-text-dark/50 uppercase mb-1 text-center font-bold">Convergence Test</div>
                <div className={`text-base tracking-widest font-bold transition-colors duration-300 ${
                  currentIteration === data.iterations.length ? 'text-eng-green' : 'text-text-light/80 dark:text-text-dark/80'
                }`}>| M₁ - M₀ | &lt; 0.5 kg</div>
              </div>
              
              {/* Branch */}
              <div className="flex w-full justify-between text-xs font-bold mt-4">
                <div className="flex flex-col items-center w-1/2">
                  <div className={`w-px h-12 transform -rotate-[30deg] origin-top mb-12 relative -left-3 transition-colors duration-300 ${currentIteration > 0 && currentIteration < data.iterations.length ? 'bg-eng-blue shadow-[0_0_8px_#2f80ed]' : 'bg-border-light dark:bg-border-dark'}`}></div>
                  <div className={`transition-colors duration-300 ${currentIteration > 0 && currentIteration < data.iterations.length ? 'text-eng-blue' : ''}`}>Fail ( &gt; 0.5 kg )</div>
                </div>
                
                <div className="flex flex-col items-center w-1/2">
                  <div className={`w-px h-12 transform rotate-[30deg] origin-top mb-12 relative left-3 transition-colors duration-300 ${currentIteration === data.iterations.length ? 'bg-eng-green shadow-[0_0_8px_#27ae60]' : 'bg-border-light dark:bg-border-dark'}`}></div>
                  <div className={`transition-colors duration-300 ${currentIteration === data.iterations.length ? 'text-eng-green' : ''}`}>Pass ( &lt; 0.5 kg )</div>
                  <div className={`h-8 w-px my-2 transition-colors duration-300 ${currentIteration === data.iterations.length ? 'bg-eng-green shadow-[0_0_8px_#27ae60]' : 'bg-border-light dark:bg-border-dark'}`}></div>
                  
                  {currentIteration === data.iterations.length ? (
                    <div className="text-eng-green bg-eng-green/10 border border-eng-green/30 px-5 py-2 flex items-center gap-2 tracking-widest shadow-[0_0_15px_rgba(39,174,96,0.2)] animate-in fade-in zoom-in duration-300">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      CONVERGED
                    </div>
                  ) : (
                    <div className="border border-border-light/30 dark:border-border-dark/30 px-5 py-2 text-text-light/30 dark:text-text-dark/30 tracking-widest">
                      PENDING
                    </div>
                  )}
                </div>
              </div>
              
            </div>
            
            {/* The Iteration Log */}
            <div className="absolute right-0 top-[10%] text-xs space-y-6 text-left z-20">
              {data.iterations.map((iter, idx) => {
                const isActive = currentIteration >= idx + 1;
                const isFinal = idx === data.iterations.length - 1 && isActive;
                return (
                  <div key={iter.id} className={`transition-all duration-500 transform ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
                    <div className={`font-bold tracking-widest mb-1 ${isFinal ? 'text-eng-green/70' : 'text-text-light/50 dark:text-text-dark/50'}`}>ITERATION 0{iter.id}</div>
                    <div className={`font-mono text-[11px] px-3 py-1 border inline-block ${isFinal ? 'bg-eng-green/10 border-eng-green/30 text-eng-green font-bold' : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark'}`}>
                      Δm = {iter.delta} kg
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          <div className="h-16 w-px bg-eng-blue/30 my-8 relative">
             <div className="absolute inset-0 w-[2px] bg-eng-blue/50 blur-[2px]"></div>
          </div>

          {/* L5 -> L4 Boundary (Hazard / Gate Style) */}
          <div className="w-full max-w-xl bg-[#0a0f1c] shadow-[0_0_40px_rgba(47,128,237,0.15)] relative overflow-hidden border border-border-light dark:border-border-dark group">
             <div className="h-2 w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(47,128,237,0.4)_10px,rgba(47,128,237,0.4)_20px)] border-b border-eng-blue/30"></div>
             
             <div className="bg-gradient-to-r from-eng-blue/5 via-eng-blue/10 to-eng-blue/5 border-b border-eng-blue/20 p-4 flex justify-between items-center">
               <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-eng-blue flex items-center gap-2">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                 ENGINEERING CONSTRAINTS
               </div>
               <div className="text-[10px] bg-eng-blue/20 px-2 py-1 rounded text-eng-blue font-bold tracking-widest">PhysicsIR</div>
             </div>
             
             <div className="p-6 grid grid-cols-2 gap-y-4 gap-x-8 text-xs font-mono bg-[#0f1423]">
                <div className="flex justify-between border-b border-border-light/20 dark:border-border-dark/20 pb-2 hover:border-eng-blue/50 transition-colors">
                  <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest font-bold">Motor</span>
                  <span className="text-text-light dark:text-text-dark font-bold">5.0 kW</span>
                </div>
                <div className="flex justify-between border-b border-border-light/20 dark:border-border-dark/20 pb-2 hover:border-eng-blue/50 transition-colors">
                  <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest font-bold">Torque</span>
                  <span className="text-text-light dark:text-text-dark font-bold">45 Nm</span>
                </div>
                <div className="flex justify-between border-b border-border-light/20 dark:border-border-dark/20 pb-2 hover:border-eng-blue/50 transition-colors">
                  <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest font-bold">Battery</span>
                  <span className="text-text-light dark:text-text-dark font-bold">72 Ah</span>
                </div>
                <div className="flex justify-between border-b border-border-light/20 dark:border-border-dark/20 pb-2 hover:border-eng-blue/50 transition-colors">
                  <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest font-bold">Voltage</span>
                  <span className="text-text-light dark:text-text-dark font-bold">60 V</span>
                </div>
                <div className="flex justify-between border-b border-border-light/20 dark:border-border-dark/20 pb-2 hover:border-eng-blue/50 transition-colors">
                  <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest font-bold">Current</span>
                  <span className="text-text-light dark:text-text-dark font-bold">80 A</span>
                </div>
                <div className="flex justify-between border-b border-border-light/20 dark:border-border-dark/20 pb-2 hover:border-eng-green/50 transition-colors">
                  <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest font-bold">Thermal</span>
                  <span className="text-eng-green font-bold uppercase tracking-widest">Pass</span>
                </div>
             </div>
          </div>

          <div className="h-12 w-px bg-eng-blue/30 mt-0 relative z-[-1]">
            <div className="absolute inset-0 w-[2px] bg-eng-blue/50 blur-[2px]"></div>
          </div>
          
          <div className="text-eng-blue font-bold tracking-[0.4em] uppercase text-xl border-t-2 border-b-2 border-eng-blue/30 py-4 w-full text-center mt-0 bg-eng-blue/5 shadow-[0_0_30px_rgba(47,128,237,0.1)]">
            L5 <span className="text-eng-blue/50 mx-2">→</span> L4
          </div>

        </div>

        {/* RIGHT COLUMN: Evidence */}
        <div className="col-start-2 col-end-3 min-w-0 flex flex-col gap-8 justify-start pt-32 relative">
           <div className="absolute -left-12 top-[152px] w-12 h-px border-t border-dashed border-eng-blue/50"></div>
           <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-6 text-xs relative shadow-md">
             
             <div className="text-[10px] font-bold text-eng-blue tracking-widest uppercase mb-4 flex items-center gap-2 border-b border-border-light/20 dark:border-border-dark/20 pb-2">
               <div className="w-1.5 h-1.5 bg-eng-blue rounded-full animate-pulse"></div>
               CONVERGENCE POLICY
             </div>
             
             <div className="space-y-4">
               <div className="flex flex-col gap-1">
                 <span className="text-text-light/40 dark:text-text-dark/40 text-[10px] tracking-widest uppercase">EVIDENCE</span>
                 <span className="font-mono bg-surface-light dark:bg-surface-dark px-2 py-1 self-start border border-border-light dark:border-border-dark text-text-light/80 dark:text-text-dark/80">_ in range(10)</span>
               </div>
               <div className="flex flex-col gap-1">
                 <span className="text-text-light/40 dark:text-text-dark/40 text-[10px] tracking-widest uppercase">CRITERION</span>
                 <span className="font-mono bg-surface-light dark:bg-surface-dark px-2 py-1 self-start border border-border-light dark:border-border-dark text-text-light/80 dark:text-text-dark/80">Δm &lt; 0.5 kg</span>
               </div>
               <div className="flex flex-col gap-1 pt-3 border-t border-border-light/30 dark:border-border-dark/30">
                 <span className="text-text-light/40 dark:text-text-dark/40 text-[10px] tracking-widest uppercase">SOURCE</span>
                 <span className="text-eng-blue font-bold font-mono">engine.py</span>
               </div>
               <div className="flex flex-col gap-1">
                 <span className="text-text-light/40 dark:text-text-dark/40 text-[10px] tracking-widest uppercase">STATUS</span>
                 <span className="text-eng-green font-bold tracking-wider flex items-center gap-1 bg-eng-green/10 self-start px-2 py-0.5 border border-eng-green/20">
                   <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                   VERIFIED
                 </span>
               </div>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};
