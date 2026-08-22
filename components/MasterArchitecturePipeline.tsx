import React from 'react';

export const MasterArchitecturePipeline = () => {
  return (
    <div className="w-full mb-16 pt-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold font-geist tracking-tight text-text-light dark:text-text-dark">ATMA Compiler Architecture</h2>
        <p className="text-text-light/60 dark:text-text-dark/60 font-mono text-sm mt-2">End-to-End Deterministic Hardware Execution Pipeline</p>
      </div>

      <div className="relative w-full overflow-x-auto pb-8">
        <div className="flex items-center justify-center min-w-max px-4">
          
          {/* Node 1: L6 Intent */}
          <div className="flex flex-col items-center w-40 relative group">
            <div className="w-14 h-14 bg-[#0a0f1c] border-2 border-eng-blue/30 text-eng-blue rounded-lg flex items-center justify-center z-10 shadow-[0_0_15px_rgba(47,128,237,0.2)] group-hover:border-eng-blue transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            </div>
            <div className="mt-4 text-center">
              <div className="text-xs font-bold text-eng-blue tracking-widest uppercase">L6 Intent</div>
              <div className="text-[10px] text-text-light/50 font-mono mt-1">Fuzzy NLP Request</div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="h-0.5 w-16 bg-eng-blue/30 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-eng-blue animate-pulse -translate-y-1/2"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-eng-blue/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></div>
          </div>

          {/* Node 2: L5 Math */}
          <div className="flex flex-col items-center w-40 relative group">
            <div className="w-14 h-14 bg-[#0a0f1c] border-2 border-eng-blue/30 text-eng-blue rounded-lg flex items-center justify-center z-10 shadow-[0_0_15px_rgba(47,128,237,0.2)] group-hover:border-eng-blue transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            </div>
            <div className="mt-4 text-center">
              <div className="text-xs font-bold text-eng-blue tracking-widest uppercase">L5 PhysicsIR</div>
              <div className="text-[10px] text-text-light/50 font-mono mt-1">Mathematical Envelope</div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="h-0.5 w-16 bg-eng-blue/30 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-eng-blue animate-pulse -translate-y-1/2" style={{animationDelay: '100ms'}}></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-eng-blue/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></div>
          </div>

          {/* Node 3: L4 Graph */}
          <div className="flex flex-col items-center w-40 relative group">
            <div className="w-14 h-14 bg-[#0a0f1c] border-2 border-eng-rule/30 text-eng-rule rounded-lg flex items-center justify-center z-10 shadow-[0_0_15px_rgba(235,87,87,0.2)] group-hover:border-eng-rule transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
            </div>
            <div className="mt-4 text-center">
              <div className="text-xs font-bold text-eng-rule tracking-widest uppercase">L4 Graph</div>
              <div className="text-[10px] text-text-light/50 font-mono mt-1">Neo4j Cypher Filter</div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="h-0.5 w-16 bg-eng-rule/30 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-eng-rule animate-pulse -translate-y-1/2" style={{animationDelay: '200ms'}}></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-eng-rule/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></div>
          </div>

          {/* Node 4: L3 Permutation */}
          <div className="flex flex-col items-center w-40 relative group">
            <div className="w-14 h-14 bg-[#0a0f1c] border-2 border-[#ffbd2e]/30 text-[#ffbd2e] rounded-lg flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,189,46,0.2)] group-hover:border-[#ffbd2e] transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <div className="mt-4 text-center">
              <div className="text-xs font-bold text-[#ffbd2e] tracking-widest uppercase">L3 Scorer</div>
              <div className="text-[10px] text-text-light/50 font-mono mt-1">Thermal Permutation</div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="h-0.5 w-16 bg-eng-green/30 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-eng-green animate-pulse -translate-y-1/2" style={{animationDelay: '300ms'}}></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-eng-green/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></div>
          </div>

          {/* Node 5: L2 SDK */}
          <div className="flex flex-col items-center w-40 relative group">
            <div className="w-14 h-14 bg-[#0a0f1c] border-2 border-eng-green/30 text-eng-green rounded-lg flex items-center justify-center z-10 shadow-[0_0_15px_rgba(39,174,96,0.2)] group-hover:border-eng-green transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
            </div>
            <div className="mt-4 text-center">
              <div className="text-xs font-bold text-eng-green tracking-widest uppercase">L2 Simulation</div>
              <div className="text-[10px] text-text-light/50 font-mono mt-1">Docker SDK (PyBaMM)</div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="h-0.5 w-16 bg-eng-green/30 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-eng-green animate-pulse -translate-y-1/2" style={{animationDelay: '400ms'}}></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-eng-green/50"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></div>
          </div>

          {/* Node 6: CP-01 Output */}
          <div className="flex flex-col items-center w-40 relative group">
            <div className="w-14 h-14 bg-eng-green/10 border-2 border-eng-green text-eng-green rounded-lg flex items-center justify-center z-10 shadow-[0_0_25px_rgba(39,174,96,0.4)]">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div className="mt-4 text-center">
              <div className="text-xs font-bold text-eng-green tracking-widest uppercase">CP-01 Frozen</div>
              <div className="text-[10px] bg-eng-green/20 text-eng-green px-1 mt-1 font-mono rounded">100% REPRODUCIBLE</div>
            </div>
          </div>

        </div>
      </div>
      
      <div className="w-full h-px bg-border-light/20 dark:bg-border-dark/20 mt-4 mb-8"></div>
    </div>
  );
};
