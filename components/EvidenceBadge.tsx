import React from 'react';
export type TraceStatus = "VERIFIED" | "UNVERIFIED" | "TRACEABILITY_GAP" | "NOT_RECORDED" | "PASS" | "FAIL";

export const EvidenceBadge = ({ status, text }: { status: TraceStatus, text?: string }) => {
  let color = "bg-bg-light dark:bg-bg-dark text-text-light/60 dark:text-text-dark/60 border-border-light dark:border-border-dark";
  
  if (status === "VERIFIED" || status === "PASS") {
    color = "bg-eng-green/10 text-eng-green border-eng-green/20";
  } else if (status === "UNVERIFIED" || status === "FAIL") {
    color = "bg-transparent text-eng-red border-transparent";
  } else if (status === "TRACEABILITY_GAP") {
    color = "bg-transparent text-eng-amber border-eng-amber border-dotted";
  } else if (status === "NOT_RECORDED") {
    color = "bg-transparent text-text-light/40 dark:text-text-dark/40 border-border-light dark:border-border-dark border-dashed";
  }

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-none text-[11px] lg:text-xs font-bold tracking-[0.1em] uppercase border transition-colors duration-200 font-mono ${color}`}>
      {text || status.replace("_", " ")}
    </span>
  );
};

export const OriginBadge = ({ origin }: { origin: string }) => {
  let color = "bg-bg-light dark:bg-bg-dark text-text-light/60 dark:text-text-dark/60 border-border-light dark:border-border-dark";
  
  if (origin === "INPUT") color = "bg-eng-blue/10 text-eng-blue border-eng-blue/20";
  else if (origin === "DERIVED") color = "bg-transparent text-eng-blue border-eng-blue border-dashed";
  else if (origin === "ASSUMPTION") color = "bg-transparent text-eng-amber border-eng-amber border-dotted";
  else if (origin === "REQUIREMENT") color = "bg-eng-green/10 text-eng-green border-eng-green/20";
  else if (origin === "CONSTANT") color = "bg-surface-light dark:bg-surface-dark text-text-light/80 dark:text-text-dark/80 border-border-light dark:border-border-dark";

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-none text-[11px] lg:text-xs font-bold border uppercase tracking-[0.1em] transition-colors duration-200 font-mono ${color}`}>
      {origin}
    </span>
  );
};
