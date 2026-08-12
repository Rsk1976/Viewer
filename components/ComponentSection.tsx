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
        
        <h2 className="text-5xl lg:text-6xl font-medium text-text-light dark:text-text-dark mb-6 tracking-tight font-geist">Catalogue Filtering & Selection</h2>
        <p className="text-lg lg:text-xl text-text-light/80 dark:text-text-dark/80 mb-16 max-w-3xl leading-relaxed font-sans">
          The Engineering Envelope generated in L5 acts as a hard constraint filter for the Neo4j catalogue. 
          Candidates that fail the bounds are rejected, while passing components are permuted and scored.
        </p>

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
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

        </div>
      </div>
    </section>
  );
};
