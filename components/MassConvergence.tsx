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
      
      {/* VISUAL EXPLANATION */}
      <div className="col-start-1 col-end-3 mb-12 relative font-sans">
        
        <div className="text-xl lg:text-2xl text-eng-blue font-bold tracking-widest uppercase mb-6 flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-eng-blue shadow-[0_0_10px_#2f80ed]"></div>
          The Chicken-and-Egg Problem
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Card 1: The Problem */}
          <div className="bg-[#0a0f1c] border border-border-light/20 dark:border-border-dark/20 p-6 flex flex-col gap-4 opacity-80 hover:opacity-100 transition-opacity">
            <div className="text-3xl">🐔</div>
            <div className="font-bold text-lg text-text-light dark:text-text-dark">The Paradox</div>
            <p className="text-sm text-text-light/70 dark:text-text-dark/70 leading-relaxed">
              To figure out motor size, you <strong>must know vehicle weight</strong>. But you can't know the weight until you've <strong>picked a motor</strong>!
            </p>
          </div>

          {/* Card 2: The Guess */}
          <div className="bg-[#0a0f1c] border border-eng-blue/30 p-6 flex flex-col gap-4 shadow-[0_0_20px_rgba(47,128,237,0.1)]">
            <div className="text-3xl">⚖️</div>
            <div className="font-bold text-lg text-eng-blue">1. The Guess</div>
            <p className="text-sm text-text-light/80 dark:text-text-dark/80 leading-relaxed">
              Start with fixed knowns (Chassis 84kg + Rider 75kg + Payload 10kg = 169kg). Add a completely arbitrary guess for the powertrain (35kg). <strong>Total = 204kg</strong>.
            </p>
          </div>

          {/* Card 3: The Check */}
          <div className="bg-[#0a0f1c] border border-eng-rule/30 p-6 flex flex-col gap-4 shadow-[0_0_20px_rgba(235,87,87,0.1)]">
            <div className="text-3xl">⚙️</div>
            <div className="font-bold text-lg text-eng-rule">2. The Reality Check</div>
            <p className="text-sm text-text-light/80 dark:text-text-dark/80 leading-relaxed">
              Engine calculates physics for 204kg. Turns out, it only needs an <strong>18.95kg</strong> powertrain! Our initial guess was <strong>16kg too heavy</strong>.
            </p>
          </div>

          {/* Card 4: The Loop */}
          <div className="bg-[#0a0f1c] border border-eng-green/30 p-6 flex flex-col gap-4 shadow-[0_0_20px_rgba(39,174,96,0.1)]">
            <div className="text-3xl">🔄</div>
            <div className="font-bold text-lg text-eng-green">3. Convergence</div>
            <p className="text-sm text-text-light/80 dark:text-text-dark/80 leading-relaxed">
              Feed the new, lighter weight back in. Engine calculates smaller motor, making it even lighter. Loops until math stabilizes. <strong>Final = 152.95kg</strong>.
            </p>
          </div>
        </div>
      </div>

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
                <path id="returnPath" d="M 40% 85% Q 5% 85% 5% 50% Q 5% 15% 45% 15%" fill="none" stroke="rgba(47,128,237,0.2)" strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowhead)" />
                <text className="text-[14px] fill-eng-blue/80 tracking-widest uppercase font-mono font-bold" dy="-10">
                  <textPath href="#returnPath" startOffset="30%">
                    NEW WEIGHT FAILS CHECK → LOOP AGAIN
                  </textPath>
                </text>
                <circle r="5" fill="#38bdf8" filter="drop-shadow(0 0 8px #38bdf8)">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M 40% 85% Q 5% 85% 5% 50% Q 5% 15% 45% 15%" />
                </circle>
              </svg>
            </div>
            
            <div className="flex flex-col items-center w-full max-w-2xl relative z-10 pt-4">
              
              <div className="grid grid-cols-[1fr_auto_1fr] gap-6 w-full items-center relative z-10">
                {/* Annotation moved to left */}
                <div className="flex justify-end">
                  <div className="max-w-[240px] text-base lg:text-lg text-text-light/90 dark:text-text-dark/90 italic border-r-2 border-eng-blue/50 pr-5 py-2 leading-relaxed text-right font-sans">
                    We can't size the motor without knowing the vehicle's weight. But we don't know the weight until we size the motor! We must start with an arbitrary guess.
                  </div>
                </div>
                {/* Center Box */}
                <div className="flex flex-col items-center">
                  <div className="text-3xl lg:text-4xl font-bold font-sans tracking-tight bg-[#0a0f1c] px-8 py-3 border border-eng-blue/30 text-white shadow-[0_0_20px_rgba(47,128,237,0.2)]">Step 1: The Guess</div>
                  <div className="text-base text-eng-blue tracking-widest uppercase mt-3 bg-[#0a0f1c] px-3 font-bold">Assume an Initial Total Weight</div>
                </div>
                {/* Right balancer */}
                <div />
              </div>
              
              <div className="h-16 w-px bg-eng-blue/50 my-2 relative">
                <div className="absolute inset-0 bg-eng-blue w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>
              
              <div className="grid grid-cols-[1fr_auto_1fr] gap-6 w-full items-center relative z-10">
                {/* Annotation moved to left */}
                <div className="flex justify-end">
                  <div className="max-w-[240px] text-base lg:text-lg text-text-light/90 dark:text-text-dark/90 italic border-r-2 border-eng-blue/50 pr-5 py-2 leading-relaxed text-right font-sans">
                    The Physics Engine calculates exactly how much motor and battery are required to move that assumed weight.
                  </div>
                </div>
                {/* Center Box */}
                <div className={`w-[380px] text-center border px-10 py-8 transition-all duration-500 shadow-lg ${
                  currentIteration > 0 && currentIteration <= data.iterations.length 
                    ? 'border-eng-blue bg-[#0a0f1c] text-white shadow-[0_0_40px_rgba(47,128,237,0.3)] border-l-4 border-l-eng-blue scale-105' 
                    : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark scale-100'
                }`}>
                  <div className="font-bold tracking-widest text-2xl lg:text-3xl uppercase mb-3">Calculate Powertrain</div>
                  <div className={`text-base uppercase tracking-wide ${currentIteration > 0 && currentIteration <= data.iterations.length ? 'text-eng-blue' : 'text-text-light/50 dark:text-text-dark/50'}`}>Size Motor & Battery for guessed weight</div>
                </div>
                {/* Right balancer */}
                <div />
              </div>

              <div className="h-16 w-px bg-eng-blue/50 my-2 relative">
                <div className="absolute inset-0 bg-eng-blue w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] gap-6 w-full items-center relative z-10">
                {/* Annotation moved to left */}
                <div className="flex justify-end">
                  <div className="max-w-[240px] text-base lg:text-lg text-text-light/90 dark:text-text-dark/90 italic border-r-2 border-eng-blue/50 pr-5 py-2 leading-relaxed text-right font-sans">
                    We add the newly calculated powertrain weight to the chassis. Does it match our original guess?
                  </div>
                </div>
                {/* Center Box */}
                <div className="flex flex-col items-center">
                  <div className="text-3xl lg:text-4xl font-bold font-sans tracking-tight bg-[#0a0f1c] px-8 py-3 border border-eng-blue/30 text-white shadow-[0_0_20px_rgba(47,128,237,0.2)]">Step 3: The Check</div>
                  <div className="text-base text-eng-blue tracking-widest uppercase mt-3 bg-[#0a0f1c] px-3 font-bold">Sum Up Actual Weights</div>
                </div>
                {/* Right balancer */}
                <div />
              </div>

              <div className="h-16 w-px bg-eng-blue/50 my-2 relative">
                <div className="absolute inset-0 bg-eng-blue w-[2px] -ml-[0.5px] blur-[2px]"></div>
              </div>

              <div className="bg-[#0a0f1c] border border-eng-blue/50 px-10 py-6 z-10 shadow-lg relative">
                <div className="text-sm tracking-widest text-eng-blue uppercase mb-3 text-center font-bold">Convergence Decision</div>
                <div className={`text-2xl tracking-widest font-bold transition-colors duration-300 text-center ${
                  currentIteration === data.iterations.length ? 'text-eng-green' : 'text-white'
                }`}>Is difference &lt; 0.5 kg?</div>
              </div>
              
              {/* Branch */}
              <div className="flex w-full max-w-md justify-between text-base font-bold mt-4 relative z-10">
                <div className="flex flex-col items-center w-1/2">
                  <div className={`w-1 h-20 transform -rotate-[30deg] origin-top mb-16 relative -left-5 transition-colors duration-300 ${currentIteration > 0 && currentIteration < data.iterations.length ? 'bg-eng-blue shadow-[0_0_20px_#2f80ed]' : 'bg-border-light/50 dark:bg-border-dark/50'}`}></div>
                  <div className={`text-lg bg-[#0a0f1c] px-6 py-3 border transition-colors duration-300 ${currentIteration > 0 && currentIteration < data.iterations.length ? 'text-eng-blue border-eng-blue shadow-[0_0_20px_rgba(47,128,237,0.3)]' : 'border-border-light/20 dark:border-border-dark/20 text-text-light/40 dark:text-text-dark/40'}`}>No (Loop Again)</div>
                </div>
                
                <div className="flex flex-col items-center w-1/2">
                  <div className={`w-1 h-20 transform rotate-[30deg] origin-top mb-16 relative left-5 transition-colors duration-300 ${currentIteration === data.iterations.length ? 'bg-eng-green shadow-[0_0_20px_#27ae60]' : 'bg-border-light/50 dark:bg-border-dark/50'}`}></div>
                  <div className={`text-lg bg-[#0a0f1c] px-6 py-3 border transition-colors duration-300 ${currentIteration === data.iterations.length ? 'text-eng-green border-eng-green shadow-[0_0_20px_rgba(39,174,96,0.3)]' : 'border-border-light/20 dark:border-border-dark/20 text-text-light/40 dark:text-text-dark/40'}`}>Yes (Converged)</div>
                  
                  {currentIteration === data.iterations.length && (
                    <div className="absolute top-[220px] text-eng-green bg-eng-green/10 border border-eng-green/50 px-8 py-4 flex items-center gap-4 tracking-widest shadow-[0_0_30px_rgba(39,174,96,0.3)] animate-in fade-in zoom-in duration-300 text-xl font-bold">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      WEIGHT FINALIZED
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
           <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-6 text-sm relative shadow-md">
             
             <div className="text-sm lg:text-base font-bold text-eng-blue tracking-widest uppercase mb-6 flex items-center gap-3 border-b border-border-light/20 dark:border-border-dark/20 pb-3">
               <div className="w-2 h-2 bg-eng-blue rounded-full animate-pulse"></div>
               CONVERGENCE POLICY
             </div>
             
             <div className="space-y-6">
               <div className="flex flex-col gap-2">
                 <span className="text-text-light/50 dark:text-text-dark/50 text-xs lg:text-sm tracking-widest uppercase font-bold">EVIDENCE</span>
                 <span className="font-mono bg-surface-light dark:bg-surface-dark px-3 py-1.5 self-start border border-border-light dark:border-border-dark text-text-light/90 dark:text-text-dark/90 text-sm lg:text-base">_ in range(10)</span>
               </div>
               <div className="flex flex-col gap-2">
                 <span className="text-text-light/50 dark:text-text-dark/50 text-xs lg:text-sm tracking-widest uppercase font-bold">CRITERION</span>
                 <span className="font-mono bg-surface-light dark:bg-surface-dark px-3 py-1.5 self-start border border-border-light dark:border-border-dark text-text-light/90 dark:text-text-dark/90 text-sm lg:text-base">Δm &lt; 0.5 kg</span>
               </div>
               <div className="flex flex-col gap-2 pt-4 border-t border-border-light/30 dark:border-border-dark/30">
                 <span className="text-text-light/50 dark:text-text-dark/50 text-xs lg:text-sm tracking-widest uppercase font-bold">SOURCE</span>
                 <span className="text-eng-blue font-bold font-mono text-sm lg:text-base">engine.py</span>
               </div>
               <div className="flex flex-col gap-2">
                 <span className="text-text-light/50 dark:text-text-dark/50 text-xs lg:text-sm tracking-widest uppercase font-bold">STATUS</span>
                 <span className="text-eng-green font-bold tracking-wider flex items-center gap-2 bg-eng-green/10 self-start px-3 py-1 border border-eng-green/20 text-sm lg:text-base">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                   VERIFIED
                 </span>
               </div>
             </div>
           </div>

           {/* Explanation Box - Redesigned as a Visual Waterfall Breakdown */}
           <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-6 text-sm relative shadow-md mt-8">
             <div className="text-sm lg:text-base font-bold text-eng-blue tracking-widest uppercase mb-6 flex items-center gap-3 border-b border-border-light/20 dark:border-border-dark/20 pb-3">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               CONVERGENCE TRACE
             </div>
             
             <div className="flex flex-col gap-4 font-mono text-xs lg:text-sm tracking-wider uppercase mt-6">
                <div className="flex justify-between items-center text-text-light dark:text-text-dark">
                  <span>Fixed Base Mass</span>
                  <span className="font-bold text-sm lg:text-base">169.00 kg</span>
                </div>
                <div className="flex justify-between items-center text-eng-blue">
                  <span>+ Powertrain Guess</span>
                  <span className="font-bold text-sm lg:text-base">+ 35.00 kg</span>
                </div>
                <div className="flex justify-between items-center text-white border-t border-border-light/20 pt-3 mt-1">
                  <span>= Initial Gross Weight</span>
                  <span className="font-bold text-sm lg:text-base">204.00 kg</span>
                </div>
                
                <div className="flex justify-between items-center text-eng-green mt-6">
                  <span>Actual Req. Powertrain</span>
                  <span className="font-bold text-sm lg:text-base">18.95 kg</span>
                </div>
                <div className="flex justify-between items-center text-eng-rule">
                  <span>- Powertrain Overshoot</span>
                  <span className="font-bold text-sm lg:text-base">- 16.05 kg</span>
                </div>
                
                <div className="flex justify-between items-center bg-eng-green/10 text-eng-green p-4 border border-eng-green/30 mt-4 font-bold text-base lg:text-lg">
                  <span>FINAL CONVERGED MASS</span>
                  <span>152.95 kg</span>
                </div>
             </div>
             
           </div>
        </div>

      </div>
    </section>
  );
};
