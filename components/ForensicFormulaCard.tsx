import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export type ValidationResult = "PASS" | "FAIL" | "VERIFIED" | "UNVERIFIED" | "TRACEABILITY_GAP";

export type EngineeringInput = {
  symbol: string;
  value: string | number;
  unit: string;
};

export type EngineeringOperation = {
  id: string;
  name: string;
  formula?: string;
  inputs: EngineeringInput[];
  substitution?: string;
  result?: { value: string | number; unit: string };
  unitDerivation?: { from: string; to: string };
  sourceFile: string;
  function?: string;
  whyTriggered?: string;
  validation?: {
    units: ValidationResult;
    numeric: ValidationResult;
    source: ValidationResult;
  };
  status: "ACTUAL" | "DERIVED" | "LOOKUP" | "INPUT" | "UNVERIFIED" | "TRACEABILITY_GAP" | "NOT_RECORDED";
  isBranch?: boolean;
  branchDecision?: "TRIGGERED" | "NOT TRIGGERED";
  branchReason?: string;
};

export const ForensicFormulaCard = ({ op, index }: { op: EngineeringOperation, index?: number }) => {
  const formattedTitle = index !== undefined 
    ? `${index < 10 ? '0' : ''}${index} · ${op.name}`
    : op.name;
  const renderMath = (math: string, displayMode = false) => {
    return { __html: katex.renderToString(math, { throwOnError: false, displayMode }) };
  };

  const getValidationColor = (status: ValidationResult) => {
    switch (status) {
      case "PASS": return "text-eng-green";
      case "FAIL": return "text-red-500";
      case "VERIFIED": return "text-eng-green";
      case "UNVERIFIED": return "text-yellow-500";
      case "TRACEABILITY_GAP": return "text-eng-rule";
      default: return "text-text-light/50 dark:text-text-dark/50";
    }
  };

  if (op.isBranch && op.branchDecision === "NOT TRIGGERED") {
    return (
      <div className="col-start-1 col-end-2 border border-border-light dark:border-border-dark bg-[#0a0f1c] p-6 text-sm lg:text-base relative opacity-70 hover:opacity-100 transition-opacity w-full">
        <div className="text-[11px] lg:text-xs font-bold text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-4 text-eng-rule flex items-center gap-2">
          <div className="w-2 h-2 bg-eng-rule rounded-full"></div>
          ALTERNATIVE / BRANCH
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="font-bold text-text-light dark:text-text-dark text-lg lg:text-xl">{formattedTitle}</div>
          <div className="bg-transparent border border-text-light/30 dark:border-text-dark/30 border-dashed px-3 py-1.5 text-[11px] lg:text-xs tracking-widest font-bold">NOT USED</div>
        </div>
        
        <div className="space-y-4 border-t border-border-light dark:border-border-dark pt-4 mt-4">
          <div className="flex flex-col gap-1">
            <span className="text-text-light/40 dark:text-text-dark/40 text-[11px] lg:text-xs tracking-widest uppercase">REASON</span>
            <span className="text-text-light/80 dark:text-text-dark/80 italic text-sm">{op.branchReason}</span>
          </div>
          <div className="flex flex-col gap-1 mt-4">
            <span className="text-text-light/40 dark:text-text-dark/40 text-[11px] lg:text-xs tracking-widest uppercase">SOURCE</span>
            <span className="text-text-light/80 dark:text-text-dark/80 font-mono bg-surface-light dark:bg-surface-dark px-3 py-2 self-start border border-border-light dark:border-border-dark mt-1 text-sm">{op.sourceFile}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="col-start-1 col-end-3 grid grid-cols-subgrid relative group w-full mb-12">
      
      {/* Connector line for dependency graph (drawn in the center column) */}
      <div className="col-start-1 col-end-2 relative">
        <div className="absolute -top-16 left-1/2 w-px h-16 bg-eng-blue/30 group-hover:bg-eng-blue/60 transition-colors z-[-1]"></div>
        <div className="absolute -bottom-16 left-1/2 w-px h-16 bg-eng-blue/30 group-hover:bg-eng-blue/60 transition-colors z-[-1]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-3 h-3 border-b-2 border-r-2 border-eng-blue/60 transform rotate-45"></div>
        </div>
      </div>

      {/* LEFT COLUMN: Derivation */}
      <div className="col-start-1 col-end-2 border border-eng-blue/30 bg-[#0a0f1c] shadow-[0_0_20px_rgba(47,128,237,0.1)] w-full font-mono text-sm lg:text-base flex flex-col relative group-hover:border-eng-blue/60 transition-colors">
        
        {/* Header */}
        <div className="bg-eng-blue/10 border-b border-eng-blue/30 px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-eng-blue tracking-widest uppercase text-xl lg:text-2xl">{formattedTitle}</div>
        </div>

        <div className="flex-1 min-w-0 p-6 flex flex-col gap-6">
          
          {op.formula && (
            <div>
              <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-2 font-bold">Formula</div>
              <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-4 text-xl lg:text-2xl overflow-x-auto" dangerouslySetInnerHTML={renderMath(op.formula, true)} />
            </div>
          )}

          <div>
            <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-2 font-bold">Inputs</div>
            <div className="space-y-1 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-4">
              {op.inputs.map((input, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm lg:text-base py-1">
                  <span className="text-eng-blue font-bold text-lg lg:text-xl" dangerouslySetInnerHTML={renderMath(input.symbol)} />
                  <div className="flex gap-4 text-text-light/80 dark:text-text-dark/80 items-center">
                    <span className="font-medium text-lg lg:text-xl">{input.value}</span>
                    <span className="text-text-light/40 dark:text-text-dark/40 font-mono text-sm lg:text-base">{input.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {op.substitution && (
            <div>
              <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-2 font-bold">Substitution</div>
              <div className="text-base lg:text-lg text-text-light/80 dark:text-text-dark/80 pl-4 py-2 border-l-4 border-eng-blue/40 overflow-x-auto" dangerouslySetInnerHTML={renderMath(op.substitution)} />
            </div>
          )}

          {op.result && (
            <div className="mt-4 border-t border-border-light/20 dark:border-border-dark/20 pt-6">
              <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-2 font-bold">Result</div>
              <div className="text-4xl lg:text-5xl font-bold text-eng-blue tracking-tight">
                {op.result.value} <span className="text-xl lg:text-2xl text-eng-blue/60 ml-2 font-medium">{op.result.unit}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Evidence Sidebar */}
      <div className="col-start-2 col-end-3 flex flex-col font-mono text-sm lg:text-base">
        
        {/* Validation / Status Header */}
        <div className={`px-4 py-2 text-xs lg:text-sm font-bold tracking-widest border mb-4 self-start ${op.status === "ACTUAL" ? "border-eng-green text-eng-green bg-eng-green/10" : "border-eng-rule text-eng-rule bg-eng-rule/10"}`}>
          {op.status}
        </div>

        {/* Source Evidence Panel */}
        <div className="border border-border-light dark:border-border-dark bg-[#0a0f1c] flex flex-col">
          <div className="bg-surface-light/30 dark:bg-surface-dark/30 border-b border-border-light/20 dark:border-border-dark/20 px-4 py-2">
            <span className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase font-bold">Source Evidence</span>
          </div>
          
          <div className="p-4 flex flex-col gap-6">
            <div>
              <div className="text-text-light dark:text-text-dark font-mono text-sm lg:text-base bg-surface-light dark:bg-surface-dark px-3 py-2 border border-border-light dark:border-border-dark truncate">
                {op.sourceFile}
              </div>
              {op.function && (
                <div className="text-text-light/70 dark:text-text-dark/70 font-mono text-xs lg:text-sm mt-2 truncate">
                  ↳ {op.function}
                </div>
              )}
            </div>

            {op.unitDerivation && (
              <div>
                <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-1 font-bold">Unit Derivation</div>
                <div className="text-sm lg:text-base flex items-center gap-2">
                  <span className="text-text-light/70 dark:text-text-dark/70" dangerouslySetInnerHTML={renderMath(op.unitDerivation.from)} />
                  <span className="text-eng-blue mx-1">→</span>
                  <span className="font-bold" dangerouslySetInnerHTML={renderMath(op.unitDerivation.to)} />
                </div>
              </div>
            )}

            {op.whyTriggered && (
              <div>
                <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-1 font-bold">Why Run?</div>
                <div className="text-xs lg:text-sm text-text-light/70 dark:text-text-dark/70 italic leading-relaxed">
                  {op.whyTriggered}
                </div>
              </div>
            )}

            {op.validation && (
              <div className="border-t border-border-light/20 dark:border-border-dark/20 pt-4">
                <div className="text-[11px] lg:text-xs text-text-light/50 dark:text-text-dark/50 tracking-widest uppercase mb-2 font-bold">Verification</div>
                <div className="space-y-2 text-xs lg:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-text-light/60 dark:text-text-dark/60 uppercase">Units</span>
                    <span className={`font-bold ${getValidationColor(op.validation.units)}`}>{op.validation.units}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-light/60 dark:text-text-dark/60 uppercase">Numeric</span>
                    <span className={`font-bold ${getValidationColor(op.validation.numeric)}`}>{op.validation.numeric}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-light/60 dark:text-text-dark/60 uppercase">Source</span>
                    <span className={`font-bold ${getValidationColor(op.validation.source)}`}>{op.validation.source}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
