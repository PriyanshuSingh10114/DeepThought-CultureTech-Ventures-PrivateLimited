
import { Sparkles, Calendar } from 'lucide-react';

export const WorkspaceHeader = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-2xl font-semibold text-stone-900 tracking-tight">Supervisor Feedback Analysis</h2>
          <p className="text-stone-500 mt-1 text-sm">Evaluate intern session transcripts for behavioral markers and KPI alignment.</p>
        </div>
        
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200/60 rounded text-xs font-medium text-amber-700">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Assisted Draft
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
            <Calendar className="w-3.5 h-3.5" />
            {currentDate}
          </div>
        </div>
      </div>
    </div>
  );
};
