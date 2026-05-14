
import { Target } from 'lucide-react';

export const RubricCard = ({ scoreData }) => {
  if (!scoreData) return null;

  return (
    <div className="bg-white rounded-xl border border-stone-200/80 shadow-[var(--shadow-card)] overflow-hidden flex flex-col h-full transition-shadow hover:shadow-[var(--shadow-hover)]">
      <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-[#faf9f8]">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-stone-400" />
          <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Rubric Alignment</h3>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 bg-stone-200/50 px-2 py-0.5 rounded">
          Suggested Assessment
        </span>
      </div>
      
      <div className="p-8 flex flex-col items-center justify-center text-center flex-1">
        <div className="relative mb-4">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-stone-100" />
            <circle 
              cx="48" 
              cy="48" 
              r="44" 
              stroke="currentColor" 
              strokeWidth="6" 
              fill="transparent" 
              strokeDasharray={276}
              strokeDashoffset={276 - (276 * scoreData.score) / 10}
              className="text-stone-800 transition-all duration-1000 ease-out" 
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-baseline">
            <span className="text-3xl font-bold text-stone-900">{scoreData.score}</span>
            <span className="text-sm font-medium text-stone-400">/10</span>
          </div>
        </div>
        
        <div className="w-full">
          <p className="text-sm text-stone-600 leading-relaxed text-left border-l-2 border-stone-100 pl-4 py-1 italic">
            "{scoreData.justification}"
          </p>
        </div>
        
        <div className="mt-8 text-[11px] text-stone-400 font-medium uppercase tracking-wider">
          AI Suggested Evaluation
        </div>
      </div>
    </div>
  );
};
