
import { EvidenceCard } from './EvidenceCard';
import { RubricCard } from './RubricCard';
import { KPICard } from './KPICard';
import { GapCard } from './GapCard';
import { FollowUpCard } from './FollowUpCard';
import { BrainCircuit, Info } from 'lucide-react';

export const AnalysisContainer = ({ analysis, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[500px] bg-white rounded-xl border border-stone-200 shadow-[var(--shadow-card)] text-center p-8">
        <div className="w-10 h-10 border-[3px] border-stone-200 border-t-stone-800 rounded-full animate-spin mb-6"></div>
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Processing Transcript...</h3>
        <p className="text-sm text-stone-500 max-w-xs mt-3 leading-relaxed">
          Applying behavioral rubrics and extracting key operational markers.
        </p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[500px] bg-white rounded-xl border border-stone-200 border-dashed text-center p-8 shadow-[var(--shadow-card)]">
        <div className="bg-[#faf9f8] p-5 rounded-2xl mb-5 border border-stone-100 shadow-sm">
          <BrainCircuit className="w-8 h-8 text-stone-400" />
        </div>
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase mb-2">Awaiting Input</h3>
        <p className="text-sm text-stone-500 max-w-sm leading-relaxed">
          Provide a session transcript and run the analysis to generate structured, rubric-aligned feedback.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-stone-100/80 border border-stone-200 rounded-lg p-3 flex items-start gap-3">
        <Info className="w-4 h-4 text-stone-500 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-stone-600 leading-relaxed">
          <strong className="font-semibold text-stone-800">AI-Generated Analysis:</strong> This evaluation is designed to assist human reviewers. Please independently verify the evidence and suggested scores before finalizing your review.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Score & Evidence (larger) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <RubricCard scoreData={analysis.rubricScore} />
          <EvidenceCard evidence={analysis.evidence} />
        </div>
        
        {/* Right column: KPIs, Gaps, Follow-ups */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <KPICard mapping={analysis.kpiMapping} />
          <GapCard gaps={analysis.gapAnalysis} />
          <FollowUpCard questions={analysis.followUpQuestions} />
        </div>
      </div>
    </div>
  );
};
