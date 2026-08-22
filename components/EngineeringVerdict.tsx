"use client";
import React from 'react';

export const EngineeringVerdict = () => {
  return (
    <section className="py-16 relative font-mono" id="engineering-verdict">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* CENTER COLUMN: Verdict Banner */}
        <div className="col-start-1 col-end-2 min-w-0 flex flex-col items-start border-r border-border-light dark:border-border-dark pr-8 relative pb-32">
          
          <div className="text-eng-green font-bold tracking-[0.5em] uppercase text-xl border-t-2 border-b-2 border-eng-green/50 py-4 w-full text-center mb-16 bg-eng-green/5 shadow-[0_0_30px_rgba(39,174,96,0.1)] flex items-center justify-center gap-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            FINAL VERDICT: CERTIFIED
          </div>

          <div className="grid grid-cols-3 gap-6 w-full">
            <div className="border border-border-light/30 dark:border-border-dark/30 bg-[#0a0f1c] p-6 text-center shadow-md">
              <div className="text-[10px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-3 font-bold">Structural Safety</div>
              <div className="text-eng-green text-xl lg:text-2xl font-bold tracking-tight mb-1">PASS</div>
              <div className="text-[10px] text-text-light/40 dark:text-text-dark/40 font-mono">FEA Margin &gt; 1.5</div>
            </div>
            
            <div className="border border-border-light/30 dark:border-border-dark/30 bg-[#0a0f1c] p-6 text-center shadow-md">
              <div className="text-[10px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-3 font-bold">Thermal Stability</div>
              <div className="text-eng-green text-xl lg:text-2xl font-bold tracking-tight mb-1">PASS</div>
              <div className="text-[10px] text-text-light/40 dark:text-text-dark/40 font-mono">T_max &lt; 60°C</div>
            </div>
            
            <div className="border border-border-light/30 dark:border-border-dark/30 bg-[#0a0f1c] p-6 text-center shadow-md">
              <div className="text-[10px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-3 font-bold">Powertrain</div>
              <div className="text-eng-green text-xl lg:text-2xl font-bold tracking-tight mb-1">PASS</div>
              <div className="text-[10px] text-text-light/40 dark:text-text-dark/40 font-mono">Trace Error &lt; 2%</div>
            </div>
          </div>
          
          <div className="w-full mt-12 p-8 border border-eng-green/30 bg-[#0a0f1c] shadow-[0_0_40px_rgba(39,174,96,0.1)]">
            <div className="flex justify-between items-center mb-6 border-b border-border-light/20 dark:border-border-dark/20 pb-4">
              <div className="text-sm font-bold text-eng-green tracking-widest uppercase">Release Artifacts</div>
              <div className="bg-eng-green/10 text-eng-green font-bold text-[10px] px-2 py-1 tracking-widest border border-eng-green/30">v1.0.0-RC2</div>
            </div>
            
            <div className="space-y-4 font-mono text-xs lg:text-sm">
              <div className="flex justify-between border-b border-border-light/10 dark:border-border-dark/10 pb-2">
                <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest">Compiler SHA-256</span>
                <span className="text-text-light/80 dark:text-text-dark/80 font-bold">a7f9b8c2...e4d1</span>
              </div>
              <div className="flex justify-between border-b border-border-light/10 dark:border-border-dark/10 pb-2">
                <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest">BOM Manifest</span>
                <span className="text-eng-blue font-bold cursor-pointer hover:underline">bom_manifest.json</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest">Build Determinism</span>
                <span className="text-eng-green font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-eng-green animate-pulse"></div>
                  100% REPRODUCIBLE
                </span>
              </div>
            </div>
          </div>
          
        </div>

        {/* RIGHT COLUMN: Evidence & Audit Auth */}
        <div className="col-start-2 col-end-3 min-w-0 pl-0 pt-0 flex flex-col gap-12">
          
          <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-8 text-sm relative shadow-md">
            <div className="text-xs lg:text-sm font-bold text-eng-green tracking-widest uppercase mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-eng-green" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              CERTIFICATION AUTHORITY
            </div>
            
            <div className="space-y-4 font-sans text-sm lg:text-base leading-relaxed text-text-light/70 dark:text-text-dark/70 border-b border-border-light/30 dark:border-border-dark/30 pb-8">
              {/* Trust Chain Visual Replacing Paragraphs */}
              <div className="flex flex-col items-center justify-center gap-2 mt-4 bg-[#0a0f1c] p-6 border border-eng-green/20 rounded shadow-inner">
                <div className="flex items-center gap-3 w-full max-w-sm text-sm">
                  <div className="bg-eng-blue/10 text-eng-blue px-3 py-1 rounded border border-eng-blue/30 font-bold w-1/3 text-center">L6 Intent</div>
                  <div className="text-eng-green/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></div>
                  <div className="text-gray-400 font-mono text-xs w-2/3">Unbreakable Math</div>
                </div>
                
                <div className="h-4 border-l border-eng-green/30"></div>
                
                <div className="flex items-center gap-3 w-full max-w-sm text-sm">
                  <div className="bg-eng-blue/10 text-eng-blue px-3 py-1 rounded border border-eng-blue/30 font-bold w-1/3 text-center">L5 Physics</div>
                  <div className="text-eng-green/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></div>
                  <div className="text-gray-400 font-mono text-xs w-2/3">Deterministic Graph</div>
                </div>
                
                <div className="h-4 border-l border-eng-green/30"></div>
                
                <div className="flex items-center gap-3 w-full max-w-sm text-sm">
                  <div className="bg-eng-blue/10 text-eng-blue px-3 py-1 rounded border border-eng-blue/30 font-bold w-1/3 text-center">L4 BOM</div>
                  <div className="text-eng-green/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></div>
                  <div className="text-gray-400 font-mono text-xs w-2/3">Dynamic Orchestration</div>
                </div>
                
                <div className="h-4 border-l border-eng-green/30"></div>
                
                <div className="flex items-center gap-3 w-full max-w-sm text-sm">
                  <div className="bg-eng-green/10 text-eng-green px-3 py-1 rounded border border-eng-green/50 font-bold w-1/3 text-center shadow-[0_0_10px_rgba(39,174,96,0.2)]">L2 Verified</div>
                  <div className="text-eng-green font-bold px-2 py-0.5 border border-eng-green/30 text-[10px] tracking-widest bg-eng-green/5 ml-auto rounded">100% REPRODUCIBLE</div>
                </div>
              </div>
            </div>

            <div className="pt-6 space-y-5 font-mono text-xs lg:text-sm">
               <div className="flex flex-col gap-1">
                 <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest text-[10px]">SIGNATURE ORCHESTRATOR</span>
                 <span className="text-text-light/90 dark:text-text-dark/90 font-bold bg-[#0f1423] px-3 py-2 border border-border-light/20 dark:border-border-dark/20">
                   pkg_frz_005_gate.py
                 </span>
               </div>
               <div className="flex flex-col gap-1">
                 <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest text-[10px]">VERIFICATION STAMP</span>
                 <span className="text-eng-green font-bold text-lg">CP-01 FROZEN</span>
               </div>
            </div>
            
            <div className="mt-8 border-t border-dashed border-border-light/30 dark:border-border-dark/30 pt-6">
              <div className="text-center text-text-light/30 dark:text-text-dark/30 text-[10px] tracking-[0.2em] uppercase font-bold">
                END OF TRACE
              </div>
            </div>
            
          </div>
          
        </div>

      </div>
    </section>
  );
};
