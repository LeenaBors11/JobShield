import React from "react";
import {
  BrainCircuit,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

function AnalysisLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-blue-500/20
                 bg-slate-900 p-8 text-center"
    >
      <div className="relative mx-auto mb-5 flex h-20 w-20
                      items-center justify-center">

        <LoaderCircle
          className="absolute h-20 w-20 animate-spin
                     text-blue-500/40"
          aria-hidden="true"
        />

        <BrainCircuit
          className="h-10 w-10 text-blue-400"
          aria-hidden="true"
        />

      </div>

      <h3 className="mb-2 text-xl font-semibold text-white">
        Analyzing Job Details
      </h3>

      <p className="text-sm text-slate-400">
        Checking fraud indicators using AI and
        keyword-based detection.
      </p>

      <div className="mt-6 flex items-center justify-center
                      gap-2 text-sm text-blue-400">

        <ShieldCheck
          size={18}
          aria-hidden="true"
        />

        <span>Please wait while we analyze your job.</span>

      </div>
    </div>
  );
}

export default AnalysisLoader;