"use client";
import React, { useEffect, useState } from 'react';

export const ExecutionSpine = () => {
  const [activeSection, setActiveSection] = useState('intent');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['intent', 'l5-physics', 'components', 'sdk-platform'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= 0 && rect.top < 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    { 
      id: 'intent', 
      label: 'L6 HUMAN INTENT',
      details: ['Vehicle → L2 Cargo', 'Range → 50 km', 'Payload → 50 kg']
    },
    { 
      id: 'l5-physics', 
      label: 'L5 PHYSICS',
      details: ['Energy & Power', 'Vehicle Dynamics', 'Thermal Envelope']
    },
    { 
      id: 'components', 
      label: 'L4 COMPONENTS',
      details: ['Motor Constraints', 'Battery Constraints']
    },
    { 
      id: 'permutation', 
      label: 'L3B PERMUTATION',
      details: ['Candidate Filtering', 'Scoring & Selection']
    },
    { 
      id: 'sdk-platform', 
      label: 'L2 SIMULATION',
      details: ['Dynamic V&V']
    }
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col items-start w-full font-mono">
      <div className="text-[11px] uppercase tracking-widest text-text-light/50 dark:text-text-dark/50 mb-12 font-bold bg-surface-light dark:bg-surface-dark px-3 py-1 border border-border-light dark:border-border-dark inline-block">
        EXECUTION SPINE
      </div>
      
      <div className="relative flex-1 w-full flex flex-col">
        {/* Continuous track line */}
        <div className="absolute left-2.5 top-2 bottom-8 w-px bg-border-light dark:bg-border-dark z-0"></div>
        
        <div className="flex flex-col gap-12 relative z-10 w-full">
          {steps.map((step, idx) => {
            const isActive = activeSection === step.id;
            // For now, let's just make the first one active if scrolling isn't working perfectly, or rely on the scroll handler
            return (
              <div key={step.id} className="flex flex-col group w-full">
                <a href={`#${step.id}`} className="flex items-start cursor-pointer w-full">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 bg-[#0a0f1c] ${
                    isActive 
                      ? 'border-eng-blue shadow-[0_0_12px_rgba(47,128,237,0.4)]' 
                      : 'border-border-light dark:border-border-dark group-hover:border-text-light/50 dark:group-hover:border-text-dark/50'
                  }`}>
                    {isActive && <div className="w-2 h-2 rounded-full bg-eng-blue"></div>}
                  </div>
                  
                  <div className="ml-4 flex flex-col">
                    <div className={`text-sm tracking-wider transition-colors duration-300 font-bold ${
                      isActive ? 'text-eng-blue' : 'text-text-light/50 dark:text-text-dark/50 group-hover:text-text-light/80 dark:group-hover:text-text-dark/80'
                    }`}>
                      {step.label}
                    </div>
                    
                    {/* Details list */}
                    <div className="mt-3 flex flex-col gap-2">
                      {step.details.map((detail, dIdx) => (
                        <div key={dIdx} className={`text-xs ${isActive ? 'text-text-light/80 dark:text-text-dark/80' : 'text-text-light/40 dark:text-text-dark/40'}`}>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
