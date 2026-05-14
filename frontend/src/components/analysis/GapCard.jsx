
import { AlertCircle, FileX2 } from 'lucide-react';

export const GapCard = ({ gaps }) => {
  if (!gaps || gaps.length === 0) return null;

  return (
    <div className="bg-[#fffdfa] rounded-xl border border-amber-200/50 shadow-[var(--shadow-card)] overflow-hidden h-full transition-shadow hover:shadow-[var(--shadow-hover)]">
      <div className="px-6 py-4 border-b border-amber-100/60 flex items-center gap-2 bg-[#fffcf5]">
        <AlertCircle className="w-4 h-4 text-amber-500" />
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Gap Analysis</h3>
      </div>
      
      <div className="p-6">
        <div className="space-y-3">
          {gaps.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <FileX2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-stone-600 leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
