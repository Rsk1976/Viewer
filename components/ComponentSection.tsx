import React from 'react';
import { scenario } from '../data/scenario';
import { EvidenceBadge } from './EvidenceBadge';
import { SourceCodeCard } from './SourceCodeCard';

export const ComponentSection = () => {
  const data = scenario.components;

  return (
    <section className="py-24 relative font-mono" id="components">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* CENTER COLUMN: Execution Graph */}
        <div className="col-start-1 col-end-2 min-w-0 pr-0 border-r border-border-light dark:border-border-dark flex flex-col">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-10 bg-eng-blue/10 text-eng-blue flex items-center justify-center font-mono font-medium text-xs lg:text-sm tracking-widest border border-eng-blue/20">L4/L3</div>
          <div className="text-xs lg:text-sm font-semibold text-eng-blue uppercase tracking-[0.12em] font-inter">Component Candidates & Permutation</div>
        </div>
        
        <h2 className="text-5xl lg:text-6xl font-medium text-text-light dark:text-text-dark mb-10 tracking-tight font-geist">Catalogue Filtering & Selection</h2>
        
        {/* Visual Flowchart Replacing Paragraphs */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 mb-12 p-6 bg-[#0a0f1c] border border-border-light/20 dark:border-border-dark/20 shadow-xl rounded">
          
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-16 h-16 bg-eng-blue/10 border-2 border-eng-blue/30 text-eng-blue rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <div className="text-sm font-bold text-text-light dark:text-text-dark tracking-widest uppercase">L5 Physics</div>
            <div className="text-[10px] text-text-light/50 font-mono mt-1">Mathematical Envelope</div>
          </div>
          
          <div className="text-eng-blue/50 hidden md:block">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </div>
          <div className="text-eng-blue/50 md:hidden">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </div>
          
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-16 h-16 bg-eng-rule/10 border-2 border-eng-rule/30 text-eng-rule rounded flex items-center justify-center mb-3">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            </div>
            <div className="text-sm font-bold text-text-light dark:text-text-dark tracking-widest uppercase">Cypher Filter</div>
            <div className="text-[10px] text-text-light/50 font-mono mt-1">selector.py (Strict Bounds)</div>
          </div>
          
          <div className="text-eng-blue/50 hidden md:block">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </div>
          <div className="text-eng-blue/50 md:hidden">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </div>
          
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-16 h-16 bg-eng-green/10 border-2 border-eng-green/30 text-eng-green rounded-lg flex items-center justify-center mb-3">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
            </div>
            <div className="text-sm font-bold text-text-light dark:text-text-dark tracking-widest uppercase">Neo4j Database</div>
            <div className="text-[10px] text-text-light/50 font-mono mt-1">Component Catalogue</div>
          </div>
          
          <div className="text-eng-blue/50 hidden md:block">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </div>
          <div className="text-eng-blue/50 md:hidden">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </div>
          
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-16 h-16 bg-[#ffbd2e]/10 border-2 border-[#ffbd2e]/30 text-[#ffbd2e] rounded flex items-center justify-center mb-3">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <div className="text-sm font-bold text-text-light dark:text-text-dark tracking-widest uppercase">Permutation</div>
            <div className="text-[10px] text-text-light/50 font-mono mt-1">scorer.py (Thermal)</div>
          </div>
          
        </div>

        <div className="mb-16 w-full rounded-md overflow-hidden border border-border-light/20 dark:border-border-dark/20 shadow-2xl">
          {/* Terminal Header */}
          <div className="bg-[#1e1e1e] px-4 py-2 flex items-center gap-2 border-b border-black/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="mx-auto text-xs font-mono text-gray-400">selector.py — ATMA Graph DB — 80x24</div>
          </div>
          {/* Terminal Body */}
          <div className="bg-[#0d1117] p-6 font-mono text-sm leading-relaxed overflow-x-auto">
            <div className="text-gray-400 mb-2"># ATMA Graph Resolution Engine v2.4.1</div>
            <div className="text-gray-400 mb-4"># Executing strict constraints against Neo4j Component Library...</div>
            
            <div className="flex mb-1">
              <span className="text-eng-green mr-2">atma@compiler:~$</span>
              <span className="text-gray-200">cat current_query.cypher</span>
            </div>
            
            <div className="bg-black/50 p-4 rounded border border-gray-800 my-4 text-blue-300">
              <div className="text-pink-400">MATCH</div> 
              <div>&nbsp;&nbsp;(m:Motor)-[:FITS]-&gt;(c:Chassis),</div>
              <div>&nbsp;&nbsp;(b:Battery)-[:POWERS]-&gt;(m:Motor)</div>
              <div className="text-pink-400">WHERE</div>
              <div>&nbsp;&nbsp;m.peak_power &gt;= <span className="text-orange-300">1.09</span> <span className="text-gray-500">// kW</span></div>
              <div>&nbsp;&nbsp;<span className="text-pink-400">AND</span> b.voltage_tier = <span className="text-orange-300">"48V"</span></div>
              <div>&nbsp;&nbsp;<span className="text-pink-400">AND</span> c.chassis_type = <span className="text-orange-300">"Cargo_Scooter"</span></div>
              <div className="text-pink-400">RETURN</div> 
              <div>&nbsp;&nbsp;m, b</div>
            </div>

            <div className="flex mb-1 mt-4">
              <span className="text-eng-green mr-2">atma@compiler:~$</span>
              <span className="text-gray-200">./selector.py --execute</span>
            </div>
            
            <div className="text-gray-400 animate-pulse mt-2">Connecting to Neo4j cluster... OK</div>
            <div className="text-gray-400">Applying L5 Engineering Envelope bounds...</div>
            <div className="text-yellow-200 mt-2">[WARN] Motor_Hub_500W rejected: peak_power (0.5kW) &lt; 1.09kW</div>
            <div className="text-yellow-200">[WARN] Battery_Pack_72V rejected: voltage tier mismatch</div>
            <div className="text-eng-green mt-2">[OK] 2 valid Motor candidates found.</div>
            <div className="text-eng-green">[OK] 1 valid Battery candidate found.</div>
            <div className="text-gray-300 mt-4">Handoff to scorer.py for thermal permutation... DONE.</div>
            <div className="flex mt-4">
              <span className="text-eng-green mr-2">atma@compiler:~$</span>
              <span className="w-2 h-4 bg-gray-400 animate-ping"></span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div>
            <h3 className="text-sm lg:text-base font-semibold text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.12em] mb-6 font-inter">Motor Candidates</h3>
            <div className="space-y-4">
              {data.motors.map((m, i) => (
                <div key={i} className={`p-6 border transition-colors duration-200 shadow-none rounded-none ${m.status === 'PASS' ? 'bg-eng-green/5 border-eng-green/30' : 'bg-eng-rule/5 border-eng-rule/30'}`}>
                  <div className="flex justify-between items-start">
                    <div className="font-mono font-medium text-text-light dark:text-text-dark text-base lg:text-lg">{m.id} <span className="text-sm lg:text-base text-text-light/60 dark:text-text-dark/60 font-sans">({m.power}kW)</span></div>
                    <EvidenceBadge status={m.status as any} />
                  </div>
                  {m.reason && <div className="text-sm lg:text-base text-eng-rule mt-3 font-medium bg-eng-rule/10 p-3 border border-eng-rule/20 transition-colors duration-200 font-sans">{m.reason}</div>}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm lg:text-base font-semibold text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.12em] mb-6 font-inter">Battery Candidates</h3>
            <div className="space-y-4">
              {data.batteries.map((b, i) => (
                <div key={i} className={`p-6 border transition-colors duration-200 shadow-none rounded-none ${b.status === 'PASS' ? 'bg-eng-green/5 border-eng-green/30' : 'bg-eng-rule/5 border-eng-rule/30'}`}>
                  <div className="flex justify-between items-start">
                    <div className="font-mono font-medium text-text-light dark:text-text-dark text-base lg:text-lg">{b.id} <span className="text-sm lg:text-base text-text-light/60 dark:text-text-dark/60 font-sans">({b.capacity}kWh)</span></div>
                    <EvidenceBadge status={b.status as any} />
                  </div>
                  {b.reason && <div className="text-sm lg:text-base text-eng-rule mt-3 font-medium bg-eng-rule/10 p-3 border border-eng-rule/20 transition-colors duration-200 font-sans">{b.reason}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-10 shadow-none transition-colors duration-200 rounded-none">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-sm lg:text-base font-semibold text-text-light dark:text-text-dark uppercase tracking-[0.12em] font-inter">Selected Configuration</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="bg-bg-light dark:bg-bg-dark border border-border-light dark:border-border-dark p-6 shadow-none transition-colors duration-200 rounded-none">
              <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.1em] mb-2 font-inter">Motor</div>
              <div className="font-mono text-base lg:text-lg font-medium text-eng-blue">{data.selected.motor}</div>
            </div>
            <div className="bg-bg-light dark:bg-bg-dark border border-border-light dark:border-border-dark p-6 shadow-none transition-colors duration-200 rounded-none">
              <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.1em] mb-2 font-inter">Battery</div>
              <div className="font-mono text-base lg:text-lg font-medium text-eng-blue">{data.selected.battery}</div>
            </div>
            <div className="bg-bg-light dark:bg-bg-dark border border-border-light dark:border-border-dark p-6 shadow-none transition-colors duration-200 rounded-none">
              <div className="text-xs lg:text-sm text-text-light/50 dark:text-text-dark/50 uppercase tracking-[0.1em] mb-2 font-inter">Controller</div>
              <div className="font-mono text-base lg:text-lg font-medium text-eng-blue">{data.selected.controller}</div>
            </div>
          </div>
          
          <div className="border border-eng-rule/30 bg-eng-rule/5 p-6 font-mono text-sm">
             <div className="text-eng-rule font-bold tracking-widest text-xs uppercase mb-4 flex items-center gap-2">
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
               Voltage Reconciliation Rule
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                <div>
                  <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest mb-1">Requested</div>
                  <div className="text-text-light dark:text-text-dark font-bold text-base">{data.voltageReconciliation?.requested}</div>
                </div>
                <div>
                  <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest mb-1">ATMA Supported Tier</div>
                  <div className="text-text-light dark:text-text-dark font-bold text-base">{data.voltageReconciliation?.supportedTiers}</div>
                </div>
                <div>
                  <div className="text-[10px] text-text-light/50 dark:text-text-dark/50 uppercase tracking-widest mb-1">Selected</div>
                  <div className="text-eng-blue font-bold text-base">{data.voltageReconciliation?.selected}</div>
                </div>
             </div>
             
             <div className="bg-[#0a0f1c] border border-border-light/20 dark:border-border-dark/20 p-4 text-xs text-text-light/70 dark:text-text-dark/70 leading-relaxed">
               <span className="font-bold text-text-light/90 dark:text-text-dark/90 mr-2">Reason:</span> 
               {data.voltageReconciliation?.reason}
             </div>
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
              <p className="font-bold text-eng-blue text-lg lg:text-xl">component_sizing_node.py</p>
              <p className="font-mono bg-[#0f1423] p-3 border border-border-light dark:border-border-dark">filter_catalogue()</p>
            </div>
            
            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark text-xs lg:text-sm space-y-3 font-mono">
              <div className="flex justify-between items-center text-text-light/40 dark:text-text-dark/40 uppercase tracking-widest">
                <span>DATA SOURCE</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Neo4j Graph Database</span>
                <span>ATMA Component Library</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <div className="border border-eng-rule/30 bg-[#0a0f1c] relative overflow-hidden shadow-lg">
              <div className="absolute top-0 left-0 w-1 h-full bg-eng-rule"></div>
              <div className="p-6 relative z-10">
                <div className="text-[10px] text-eng-rule font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                  L3 Thermal Permutation Math
                </div>
                
                <h4 className="text-sm font-semibold text-text-light dark:text-text-dark mb-4">Continuous Thermal Resistance</h4>
                
                <div className="bg-[#0f1423] p-4 border border-border-light/20 dark:border-border-dark/20 flex justify-center mb-4">
                  <div className="font-serif text-lg text-text-light dark:text-text-dark italic">
                    R<sub className="text-xs">th</sub> = <span className="text-eng-rule">T<sub className="text-[10px]">max</sub> - T<sub className="text-[10px]">amb</sub></span> / <span className="text-eng-blue">P<sub className="text-[10px]">loss</sub></span>
                  </div>
                </div>
                
                <p className="text-xs text-text-light/70 dark:text-text-dark/70 leading-relaxed font-sans">
                  The <code className="text-eng-blue bg-eng-blue/10 px-1 rounded">scorer.py</code> module calculates the required thermal resistance <code className="text-eng-rule bg-eng-rule/10 px-1 rounded">R_th_kpw</code>. Any permutation where the motor's actual thermal resistance is higher than this value is instantly rejected to prevent insulation failure.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
