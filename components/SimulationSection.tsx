"use client";
import React from 'react';
import { scenario } from '../data/scenario';

const MetricRow = ({ data }: { data: any }) => (
  <tr className="border-b border-border-light/20 dark:border-border-dark/20 hover:bg-[#0f1423] transition-colors">
    <td className="py-3 px-4 font-bold text-eng-blue whitespace-nowrap">{data.result} {data.units}</td>
    <td className="py-3 px-4 text-text-light/70 dark:text-text-dark/70">{data.req}</td>
    <td className="py-3 px-4 text-text-light/50 dark:text-text-dark/50">{data.margin}</td>
    <td className="py-3 px-4 font-sans text-sm text-text-light/80 dark:text-text-dark/80">{data.model}</td>
    <td className="py-3 px-4 text-[10px] tracking-widest text-text-light/40 dark:text-text-dark/40 uppercase">{data.source}</td>
    <td className="py-3 px-4">
      <span className="text-[10px] bg-eng-green/10 text-eng-green px-2 py-0.5 border border-eng-green/20">{data.verif}</span>
    </td>
    <td className="py-3 px-4">
      <span className={`text-[10px] px-2 py-0.5 border ${data.val === 'PASS' ? 'bg-eng-green/10 text-eng-green border-eng-green/20' : 'bg-eng-rule/10 text-eng-rule border-eng-rule/20'}`}>{data.val}</span>
    </td>
    <td className="py-3 px-4 text-right">
      <span className={`text-xs font-bold tracking-widest ${data.status === 'VERIFIED' ? 'text-eng-green' : 'text-eng-rule'}`}>{data.status}</span>
    </td>
  </tr>
);

export const SimulationSection = () => {
  const l2 = scenario.simulation.l2;

  const sections = [
    { id: "01", title: "Simulation Configuration", data: l2.config },
    { id: "02", title: "Vehicle Dynamics", data: l2.dynamics },
    { id: "03", title: "Electrical Demand", data: l2.electrical },
    { id: "04", title: "Battery Simulation", data: l2.battery },
    { id: "05", title: "Motor Validation", data: l2.motor },
    { id: "06", title: "Thermal Validation", data: l2.thermal },
    { id: "07", title: "Range / Energy", data: l2.range },
    { id: "08", title: "Vehicle-Dynamics Checks", data: l2.checks }
  ];

  return (
    <section className="py-16 relative font-mono" id="simulation">
      <div className="w-full flex flex-col items-start relative z-10 pt-8">
        
        <div className="text-eng-blue font-bold tracking-[0.4em] uppercase text-3xl lg:text-4xl border-t-2 border-b-2 border-eng-blue/30 py-8 w-full text-center mb-16 bg-eng-blue/5 shadow-[0_0_30px_rgba(47,128,237,0.1)]">
          L2: V&V SIMULATION
        </div>

        {/* Causal Chain: Dynamics */}
        <div className="w-full mb-16 p-8 bg-[#0a0f1c] border border-border-light/30 dark:border-border-dark/30 shadow-[0_0_20px_rgba(47,128,237,0.05)]">
          <div className="text-xs text-eng-blue tracking-[0.2em] mb-6 uppercase font-bold text-center">Engineering Causality: Vehicle Dynamics to Electrical Demand</div>
          <div className="flex flex-col items-center gap-2 text-sm text-text-light/70 dark:text-text-dark/70">
            <span>Vehicle mass + Road condition + Speed + Acceleration + Grade + Aerodynamics</span>
            <span className="text-eng-blue">↓</span>
            <span className="font-bold text-text-light dark:text-text-dark">Tractive force</span>
            <span className="text-eng-blue">↓</span>
            <span className="font-bold text-text-light dark:text-text-dark">Wheel torque</span>
            <span className="text-eng-blue">↓</span>
            <span className="font-bold text-text-light dark:text-text-dark">Motor torque / speed</span>
            <span className="text-eng-blue">↓</span>
            <span className="font-bold text-text-light dark:text-text-dark">Motor power</span>
            <span className="text-eng-blue">↓</span>
            <span className="font-bold text-eng-blue border border-eng-blue/30 bg-eng-blue/10 px-4 py-1 mt-2">Electrical demand</span>
          </div>
        </div>

        {/* Causal Chain: Battery */}
        <div className="w-full mb-24 p-8 bg-[#0a0f1c] border border-eng-green/30 shadow-[0_0_20px_rgba(39,174,96,0.05)]">
          <div className="text-xs text-eng-green tracking-[0.2em] mb-6 uppercase font-bold text-center flex justify-center items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            Engineering Causality: SDK Integration & Dynamic Simulation
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm text-text-light/80 dark:text-text-dark/80 font-sans leading-relaxed">
            <div>
              <h4 className="font-bold text-eng-green uppercase tracking-widest text-xs mb-3 font-mono border-b border-eng-green/20 pb-2">Analytical Vehicle Dynamics (<code className="text-xs bg-black/30 px-1 py-0.5">vehicle_model.py</code>)</h4>
              <p className="mb-4">The chosen component permutation is loaded into a 1Hz longitudinal dynamics model. Throttle input, wheel slip, acceleration, and aerodynamic drag are simulated over a real-world city route to generate the true mechanical load (motor torque, RPM, power loss).</p>
              <p>This generates a continuous <strong>C-rate vs. Time</strong> profile for the battery pack.</p>
            </div>
            <div>
              <h4 className="font-bold text-eng-green uppercase tracking-widest text-xs mb-3 font-mono border-b border-eng-green/20 pb-2">Electrochemical Solve (<code className="text-xs bg-black/30 px-1 py-0.5">pybamm_runner.py</code>)</h4>
              <p className="mb-4">The C-rate profile is handed off to the ATMA Battery SDK, spinning up the PyBaMM solver. Using the Single Particle Model (SPM) with Chen2020 parameters, it solves the core electrochemistry.</p>
              <p>It returns exact Pack SOC%, Terminal Voltage, and Current transients. <code className="text-xs bg-black/30 px-1 py-0.5">orchestrator.py</code> aligns this with the mechanical time series to ensure voltage bounds and thermal limits are respected.</p>
            </div>
          </div>
          
          <div className="mt-8 flex flex-col items-center gap-2 text-sm text-text-light/70 dark:text-text-dark/70 pt-8 border-t border-eng-green/20">
            <span className="font-bold text-eng-green bg-eng-green/10 border border-eng-green/30 px-3 py-1 my-1">ATMA Battery SDK (PyBaMM / SPM)</span>
            <span className="text-eng-green">↓</span>
            <div className="flex gap-4 mt-2">
              <span className="border border-eng-green/20 px-3 py-1 text-eng-green font-bold">SOC</span>
              <span className="border border-eng-green/20 px-3 py-1 text-eng-green font-bold">Voltage</span>
              <span className="border border-eng-green/20 px-3 py-1 text-eng-green font-bold">Current</span>
              <span className="border border-eng-green/20 px-3 py-1 text-eng-green font-bold">Power</span>
            </div>
          </div>
        </div>

        {/* 11-Step V&V Matrix */}
        <div className="w-full">
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-text-light dark:text-text-dark mb-8 tracking-tight font-geist text-center">The Final Compiler Diff</h3>
            
            <div className="flex flex-col lg:flex-row items-stretch justify-center gap-4 lg:gap-0 relative">
              <div className="bg-[#0a0f1c] border border-eng-blue/40 p-6 flex-1 text-center shadow-[0_0_20px_rgba(47,128,237,0.1)] z-10 relative">
                <div className="text-eng-blue font-bold tracking-widest text-xs uppercase mb-2">L6/L5 Theory</div>
                <div className="text-xl font-bold text-text-light dark:text-text-dark">Theoretical Requirements</div>
                <div className="text-sm text-text-light/60 dark:text-text-dark/60 mt-2 font-mono">MissionBuilder / Math Physics</div>
              </div>
              
              <div className="hidden lg:flex items-center justify-center w-24 z-20 -mx-6">
                <div className="bg-[#0f1423] rounded-full border-2 border-border-light/50 dark:border-border-dark/50 p-3 shadow-xl">
                  <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </div>
              </div>
              
              <div className="bg-[#0a0f1c] border border-eng-green/40 p-6 flex-1 text-center shadow-[0_0_20px_rgba(39,174,96,0.1)] z-10 relative">
                <div className="text-eng-green font-bold tracking-widest text-xs uppercase mb-2">L2 Reality</div>
                <div className="text-xl font-bold text-text-light dark:text-text-dark">Dynamic Simulation Results</div>
                <div className="text-sm text-text-light/60 dark:text-text-dark/60 mt-2 font-mono">PyBaMM / CMVR Virtual</div>
              </div>
            </div>
            
            <div className="text-center mt-8 max-w-3xl mx-auto">
              <p className="text-base lg:text-lg text-text-light/80 dark:text-text-dark/80 leading-relaxed font-sans">
                This matrix is where ATMA closes the loop. It forces the theoretical <strong>Requirements</strong> to fight against the dynamic simulated <strong>Results</strong>. Only if the simulated reality safely exceeds the theoretical boundary does a row earn a green <code className="bg-eng-green/10 text-eng-green px-2 py-0.5 border border-eng-green/20 text-xs font-bold rounded-sm">VERIFIED</code> stamp.
              </p>
            </div>
          </div>

          {sections.map((section) => (
            <div key={section.id} className="mb-12">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-2xl font-bold text-text-light/30 dark:text-text-dark/30">{section.id}</div>
                <div className="text-xl font-bold tracking-widest uppercase text-text-light dark:text-text-dark">{section.title}</div>
              </div>
              
              <div className="overflow-x-auto w-full bg-[#0a0f1c] border border-border-light dark:border-border-dark shadow-md">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#0f1423] text-xs uppercase tracking-widest text-text-light/50 dark:text-text-dark/50">
                    <tr>
                      <th className="py-3 px-4 font-medium">Result</th>
                      <th className="py-3 px-4 font-medium">Requirement</th>
                      <th className="py-3 px-4 font-medium">Margin</th>
                      <th className="py-3 px-4 font-medium">Model</th>
                      <th className="py-3 px-4 font-medium">Source</th>
                      <th className="py-3 px-4 font-medium">Verif.</th>
                      <th className="py-3 px-4 font-medium">Valid.</th>
                      <th className="py-3 px-4 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.data.map((row: any, i: number) => (
                      <MetricRow key={i} data={row} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          
          {/* Section 09, 10, 11 (Summarized at the end) */}
          <div className="mt-20 border-t-2 border-eng-blue/30 pt-16 w-full text-center">
             <div className="text-sm tracking-[0.3em] uppercase text-text-light/50 dark:text-text-dark/50 mb-4">09/10/11 Overall V&V Status</div>
             <div className="text-4xl lg:text-6xl font-bold text-eng-green tracking-widest uppercase mb-6 bg-eng-green/10 py-6 border border-eng-green/30">
               PARTIALLY VERIFIED
             </div>
             <p className="text-text-light/60 dark:text-text-dark/60 font-sans max-w-2xl mx-auto">
               The L2 Simulation loop executed successfully. Core powertrain metrics (Battery, Motor, Inverter, Range) passed PyBaMM and CMVR validation checks. Load Transfer margins currently remain UNVERIFIED due to a missing suspension stiffness parameter in the L4 static catalogue.
             </p>
          </div>

        </div>
      </div>
    </section>
  );
};
