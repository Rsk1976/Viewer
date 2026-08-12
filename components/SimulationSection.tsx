"use client";
import React from 'react';
import katex from 'katex';
import { scenario } from '../data/scenario';

export const SimulationSection = () => {
  const sim = scenario.simulation.batterySdk;

  const renderMath = (math: string) => {
    return { __html: katex.renderToString(math, { throwOnError: false, displayMode: true }) };
  };

  const renderMathInline = (math: string) => {
    return { __html: katex.renderToString(math, { throwOnError: false }) };
  };

  return (
    <section className="py-16 relative font-mono" id="simulation">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* CENTER COLUMN: Execution Graph */}
        <div className="col-start-1 col-end-2 min-w-0 flex flex-col items-center border-r border-border-light dark:border-border-dark pr-0 relative">
          
          <div className="text-eng-blue font-bold tracking-[0.4em] uppercase text-3xl lg:text-4xl border-t-2 border-b-2 border-eng-blue/30 py-8 w-full text-center mb-16 bg-eng-blue/5 shadow-[0_0_30px_rgba(47,128,237,0.1)]">
            L2: V&V SIMULATION
          </div>

          {/* Animated background SVG for lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex justify-center top-24">
            <svg width="100%" height="100%" style={{ minHeight: '1200px' }}>
              <defs>
                <linearGradient id="lineGradSim" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#27ae60" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#27ae60" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#27ae60" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <line x1="50%" y1="0" x2="50%" y2="100%" stroke="url(#lineGradSim)" strokeWidth="1" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
              </line>
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-center w-full">
            
            {/* Vehicle Model */}
            <div className="border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-12 py-6 mb-8 shadow-md text-center min-w-[320px]">
              <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 tracking-[0.2em] mb-2 uppercase">1D Longitudinal</div>
              <div className="font-bold text-xl lg:text-2xl text-text-light dark:text-text-dark">Vehicle Model</div>
            </div>

            <div className="h-8 w-px bg-transparent mb-8"></div>

            {/* C-Rate / Demand */}
            <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] px-12 py-6 mb-8 shadow-[0_0_15px_rgba(39,174,96,0.1)] text-center min-w-[320px]">
              <div className="text-xs lg:text-sm text-eng-green tracking-[0.2em] mb-2 uppercase font-bold">Trace</div>
              <div className="font-bold text-xl lg:text-2xl text-eng-green">Current Demand (C-Rate)</div>
            </div>

            <div className="h-8 w-px bg-transparent mb-8"></div>

            {/* pybamm_runner.py */}
            <div className="border border-eng-green/40 bg-[#0a0f1c] w-5/6 max-w-xl p-8 text-center shadow-[0_0_20px_rgba(39,174,96,0.15)] relative mb-8 group hover:border-eng-green transition-colors">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-eng-green/20 via-eng-green/50 to-eng-green/20"></div>
               <div className="text-eng-green font-bold text-2xl lg:text-3xl mb-2">pybamm_runner.py</div>
               <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 tracking-wider uppercase mb-8">BatteryMission → run_mission()</div>
               
               <div className="grid grid-cols-2 gap-6 text-left">
                 <div className="bg-[#0f1423] p-4 border border-border-light/20 dark:border-border-dark/20">
                   <div className="text-[10px] lg:text-xs uppercase tracking-widest text-text-light/40 dark:text-text-dark/40 mb-2">Chemistry</div>
                   <div className="font-bold text-base lg:text-lg text-text-light dark:text-text-dark">{sim.inputs[1]}</div>
                 </div>
                 <div className="bg-[#0f1423] p-4 border border-border-light/20 dark:border-border-dark/20">
                   <div className="text-[10px] lg:text-xs uppercase tracking-widest text-text-light/40 dark:text-text-dark/40 mb-2">Initial State</div>
                   <div className="font-bold text-base lg:text-lg text-text-light dark:text-text-dark">{sim.inputs[2]}</div>
                 </div>
               </div>
            </div>

            <div className="h-8 w-px bg-transparent mb-8"></div>

            {/* PyBaMM SPM Math Block */}
            <div className="border border-eng-green/60 bg-[#0a0f1c] w-full max-w-3xl p-10 text-center shadow-[0_0_30px_rgba(39,174,96,0.2)] relative mb-12">
               <div className="text-eng-green font-bold text-xl lg:text-2xl mb-4 uppercase tracking-widest flex justify-center items-center gap-3">
                 <svg className="w-6 h-6 text-eng-green" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                 {sim.model}
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                 {/* Fick's Law */}
                 <div className="min-w-0 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-6 text-left shadow-inner">
                   <div className="text-xs lg:text-sm text-eng-green tracking-widest uppercase font-bold mb-4 border-b border-border-light/30 dark:border-border-dark/30 pb-2">Solid-Phase Diffusion</div>
                   <div className="font-mono text-base lg:text-lg overflow-x-auto text-text-light/90 dark:text-text-dark/90 py-4" dangerouslySetInnerHTML={renderMath("\\frac{\\partial c_s}{\\partial t} = \\frac{1}{r^2} \\frac{\\partial}{\\partial r} \\left(r^2 D_s \\frac{\\partial c_s}{\\partial r}\\right)")} />
                   <div className="text-[10px] lg:text-xs text-text-light/50 dark:text-text-dark/50 mt-4 italic">Fick's law of spherical diffusion</div>
                 </div>

                 {/* Butler-Volmer */}
                 <div className="min-w-0 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-6 text-left shadow-inner">
                   <div className="text-xs lg:text-sm text-eng-green tracking-widest uppercase font-bold mb-4 border-b border-border-light/30 dark:border-border-dark/30 pb-2">Reaction Kinetics</div>
                   <div className="font-mono text-base lg:text-lg overflow-x-auto text-text-light/90 dark:text-text-dark/90 py-4" dangerouslySetInnerHTML={renderMath("j = i_0 \\left( e^{\\frac{\\alpha_a F}{RT} \\eta} - e^{-\\frac{\\alpha_c F}{RT} \\eta} \\right)")} />
                   <div className="text-[10px] lg:text-xs text-text-light/50 dark:text-text-dark/50 mt-4 italic">Butler-Volmer equation</div>
                 </div>
               </div>
            </div>

            {/* Validation Outputs */}
            <div className="flex gap-8 w-full justify-center mt-6">
              {sim.outputs.map((out, i) => (
                <div key={i} className="border border-eng-green/30 bg-eng-green/5 px-8 py-6 w-56 text-center relative shadow-[0_0_15px_rgba(39,174,96,0.1)]">
                  <div className="text-xs lg:text-sm uppercase tracking-widest text-text-light/60 dark:text-text-dark/60 mb-3">{out.name}</div>
                  <div className="font-bold text-3xl lg:text-4xl text-text-light dark:text-text-dark mb-2">{out.value}</div>
                  <div className="text-[10px] lg:text-xs text-text-light/40 dark:text-text-dark/40 font-mono mb-4">Limit: {out.limit}</div>
                  <div className="inline-flex items-center gap-1 text-[11px] lg:text-xs font-bold text-eng-green tracking-widest bg-eng-green/10 px-3 py-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {out.status}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Evidence & Source Rail */}
        <div className="col-start-2 col-end-3 min-w-0 pl-0 pt-[380px] flex flex-col gap-12">
           <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-8 text-sm relative shadow-md">
             <div className="text-xs lg:text-sm font-bold text-eng-green tracking-widest uppercase mb-4 flex items-center gap-2">
               <svg className="w-4 h-4 text-eng-green" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               L2 FORENSIC AUDIT
             </div>
             
             <div className="space-y-4 font-sans text-sm lg:text-base leading-relaxed text-text-light/70 dark:text-text-dark/70 border-b border-border-light/30 dark:border-border-dark/30 pb-6">
               <p>The selected Battery Architecture is validated natively via PyBaMM.</p>
               <p>ATMA translates the L4 Part parameters into a standard Single Particle Model (SPM) using Chen2020 degradation parameters to simulate thermal runaway and C-Rate safety limits.</p>
             </div>

             <div className="pt-6 text-xs lg:text-sm space-y-4 font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">SOURCE</span>
                  <span className="text-eng-green font-bold text-base lg:text-lg">pybamm_runner.py</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">TEST VECTOR</span>
                  <span className="text-text-light dark:text-text-dark bg-surface-light dark:bg-surface-dark px-2 py-1 border border-border-light dark:border-border-dark text-base lg:text-lg">test_mission.py</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-border-light/20 dark:border-border-dark/20">
                  <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">SDK STATUS</span>
                  <span className="text-eng-green font-bold tracking-wider text-base lg:text-lg">{sim.status}</span>
                </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};
