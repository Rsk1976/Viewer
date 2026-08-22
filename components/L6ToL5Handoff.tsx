import React from 'react';
import { scenario } from '../data/scenario';

export const L6ToL5Handoff = () => {
  const data = scenario.l6ToL5;

  return (
    <div className="relative w-full font-mono" id="intent">
      
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-4">
        
        {/* CENTER COLUMN (Execution) */}
        <div className="col-start-1 col-end-2 min-w-0 flex flex-col items-center">
          
          <div className="text-eng-blue font-bold tracking-[0.3em] uppercase text-lg mb-8 bg-[#0a0f1c] px-6 py-2 border border-eng-blue/30 shadow-[0_0_20px_rgba(47,128,237,0.15)] flex items-center gap-3">
            L6
            <svg className="w-4 h-4 text-eng-blue/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            L5
          </div>
          
          <div className="text-text-light/90 dark:text-text-dark/90 text-center mb-8 bg-surface-light dark:bg-surface-dark p-6 border border-border-light dark:border-border-dark min-w-[280px] shadow-md relative group w-full max-w-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-light/50 dark:text-text-dark/50 mb-4 border-b border-border-light/50 dark:border-border-dark/50 pb-2">HUMAN INTENT</div>
            <div className="text-sm font-sans space-y-2 text-left font-medium italic">
              "{scenario.intent.humanStatement}"
            </div>
          </div>

          <div className="bg-[#0a0f1c] border border-eng-blue/40 px-8 py-3 text-center mb-6 shadow-[0_0_25px_rgba(47,128,237,0.1)] relative group">
            <div className="absolute -top-8 left-1/2 w-px h-8 bg-eng-blue/30"></div>
            <div className="absolute -bottom-6 left-1/2 w-px h-6 bg-eng-blue/30"></div>
            <div className="font-bold text-eng-blue text-base mb-1">domain_classifier.py</div>
            <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.2em] font-bold">Domain & Subtype Resolution</div>
          </div>

          <div className="bg-[#0a0f1c] border border-eng-blue/40 px-8 py-3 text-center mb-8 shadow-[0_0_25px_rgba(47,128,237,0.1)] relative group">
            <div className="font-bold text-eng-blue text-base mb-1">needs.py</div>
            <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.2em] font-bold">Pydantic Schema Extraction</div>
          </div>

          <div className="text-text-light/90 dark:text-text-dark/90 text-left mb-8 bg-eng-blue/5 p-6 border border-eng-blue/30 min-w-[320px] shadow-[0_0_20px_rgba(47,128,237,0.05)] w-full max-w-2xl relative">
            <div className="absolute -top-6 left-1/2 w-px h-6 bg-eng-blue/30"></div>
            <div className="absolute -bottom-6 left-1/2 w-px h-6 bg-eng-blue/30"></div>
            
            <div className="text-sm uppercase tracking-[0.2em] text-eng-blue font-bold border-b border-eng-blue/20 pb-3 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                PHYSICS INTENT FIELD MAP
              </div>
              <div className="text-eng-rule bg-eng-rule/10 px-2 py-1 text-xs">NO CALCULATION OCCURS HERE</div>
            </div>
            <div className="text-sm space-y-4 font-mono w-full">
              {data.mappings.map((map, idx) => (
                <div key={idx} className="flex flex-col gap-1 border-b border-eng-blue/20 pb-4">
                  <div className="flex justify-between items-center bg-[#0a0f1c] px-3 py-3 border border-border-light/20 dark:border-border-dark/20">
                    <span className="font-bold text-eng-blue text-lg">{map.field}</span>
                    <span className="font-bold text-base text-eng-rule bg-eng-rule/10 px-3 py-1 tracking-widest">{map.value}</span>
                  </div>
                  <div className="flex justify-between items-center text-base lg:text-lg px-2 mt-4 mb-4">
                    <div className="flex flex-col gap-2 w-1/2 pr-4">
                      <span className="text-[#00ffaa] font-bold tracking-wide">User: {map.source.split('(')[0].trim()}</span>
                      {map.source.includes('(') && (
                        <span className="text-text-light/90 dark:text-text-dark/90 text-sm lg:text-base font-sans pl-3 border-l-2 border-[#00ffaa]/40">
                          ↳ {map.source.split('(')[1]?.replace(')','')}
                        </span>
                      )}
                    </div>
                    
                    <span className="text-text-light/30 text-3xl mx-2 shrink-0">→</span>
                    
                    <div className="flex flex-col gap-2 text-right w-1/2 pl-4">
                      <span className="text-[#44aaff] font-bold tracking-wide">Engine default: {map.consumer.split(' ')[0]}</span>
                      {map.consumer.split(' ').length > 1 && (
                        <span className="text-text-light/90 dark:text-text-dark/90 text-sm lg:text-base font-sans pr-3 border-r-2 border-[#44aaff]/40">
                          ↳ {map.consumer.split(' ').slice(1).join(' ')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0a0f1c] border border-eng-blue/40 px-8 py-3 text-center min-w-[320px] shadow-[0_0_25px_rgba(47,128,237,0.1)] relative">
            <div className="font-bold text-eng-blue text-base mb-1">{scenario.physics.engine.file}</div>
            <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.2em] font-bold">{scenario.physics.engine.function}</div>
          </div>
          
        </div>

        {/* RIGHT COLUMN (Evidence) */}
        <div className="col-start-2 col-end-3 min-w-0 relative flex flex-col justify-start pt-16">
          <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] p-6 text-sm lg:text-base relative shadow-md">
             <div className="text-[11px] lg:text-xs font-bold text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-4 flex items-center gap-2">
               <svg className="w-4 h-4 text-text-light/40 dark:text-text-dark/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               L6 TO L5 TRACEABILITY
             </div>
             
             <div className="space-y-3 font-sans text-xs lg:text-sm leading-relaxed text-text-light/70 dark:text-text-dark/70">
               <p>The compiler enforces a strict boundary between human operational intent (L6) and physical parameters (L5) via rigid schema extraction.</p>
               <ul className="list-disc pl-4 space-y-3">
                 <li><strong>Domain Classification (<code className="bg-surface-light dark:bg-surface-dark px-1">domain_classifier.py</code>)</strong>: Uses an LLM to classify the raw unstructured text into a known domain/subtype (e.g. <code className="bg-surface-light dark:bg-surface-dark px-1 text-eng-blue">vehicle / 2w_cargo</code>).</li>
                 <li><strong>Structured Extraction (<code className="bg-surface-light dark:bg-surface-dark px-1">needs.py</code>)</strong>: Loads a specific skill prompt based on the domain and forces the LLM to output a strict Pydantic contract (<code className="bg-surface-light dark:bg-surface-dark px-1 text-eng-blue">L6PhysicsInput</code>), converting raw text directly into a typed dictionary.</li>
               </ul>
             </div>

             <div className="pt-4 mt-4 border-t border-border-light dark:border-border-dark text-[11px] lg:text-xs space-y-2 font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">SOURCE</span>
                  <span className="text-text-light dark:text-text-dark font-bold">backend/app/pipeline/nodes/needs</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">STATUS</span>
                  <span className="text-eng-green font-bold tracking-wider bg-eng-green/10 px-2 py-0.5 border border-eng-green/20">VERIFIED</span>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};
