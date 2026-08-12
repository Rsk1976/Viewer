"use client";
import React from 'react';
import { scenario } from '../data/scenario';
import { ForensicFormulaCard } from './ForensicFormulaCard';

export const MotorPhysicsSection = () => {
  const motorOps = scenario.physics.motorOperations;

  return (
    <section className="py-16 relative font-mono" id="motor-physics">
      <div className="w-full grid grid-cols-[minmax(0,760px)_minmax(0,300px)] gap-x-12 relative z-10 pt-8">
        
        {/* CENTER COLUMN BACKGROUND: Execution Graph Spine */}
        <div className="col-start-1 col-end-2 absolute inset-y-0 left-0 w-full pointer-events-none overflow-hidden z-0 flex justify-center">
          
          {/* Animated background SVG for lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex justify-center">
            <svg width="100%" height="100%" style={{ minHeight: '1000px' }}>
              <defs>
                <filter id="glow_line">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2f80ed" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#2f80ed" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#2f80ed" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <line x1="50%" y1="0" x2="50%" y2="100%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
              </line>
            </svg>
          </div>
        </div>
        {motorOps.map((op, idx) => (
          <ForensicFormulaCard key={idx} op={op} index={idx + 1} />
        ))}
          
        <div className="col-start-1 col-end-2 flex justify-center mt-8">
          <div className="border-2 border-eng-blue bg-eng-blue/10 px-12 py-6 mb-8 text-eng-blue font-bold tracking-widest text-lg lg:text-xl uppercase shadow-[0_0_30px_rgba(47,128,237,0.3)] relative z-10">
            MOTOR REQUIREMENT
          </div>
        </div>



      </div>
    </section>
  );
};
