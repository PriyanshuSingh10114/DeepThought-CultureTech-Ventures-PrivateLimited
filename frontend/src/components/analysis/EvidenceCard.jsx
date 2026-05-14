
import { Quote, Plus, Minus, Info } from 'lucide-react';

export const EvidenceCard = ({ evidence }) => {
  if (!evidence || evidence.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-stone-200/80 shadow-[var(--shadow-card)] overflow-hidden transition-shadow hover:shadow-[var(--shadow-hover)] h-full">
      <div className="px-6 py-4 border-b border-stone-100 flex items-center gap-2 bg-[#faf9f8]">
        <Quote className="w-4 h-4 text-stone-400" />
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Extracted Evidence</h3>
      </div>
      
      <div className="p-6 space-y-5">
        {evidence.map((item, index) => {
          const itemType = typeof item.type === 'string' ? item.type.toLowerCase() : 'neutral';
          const isPos = itemType === 'positive';
          const isNeg = itemType === 'negative';
          
          return (
            <div key={index} className="group flex flex-col gap-2 p-4 rounded-lg bg-stone-50/50 border border-stone-100 hover:border-stone-200 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {isPos ? (
                    <div className="bg-emerald-100 text-emerald-700 p-1 rounded-sm"><Plus className="w-3 h-3" /></div>
                  ) : isNeg ? (
                    <div className="bg-rose-100 text-rose-700 p-1 rounded-sm"><Minus className="w-3 h-3" /></div>
                  ) : (
                    <div className="bg-slate-100 text-slate-700 p-1 rounded-sm"><Info className="w-3 h-3" /></div>
                  )}
                </div>
                <blockquote className="flex-1 text-sm text-stone-700 font-medium leading-relaxed italic">
                  "{item.quote}"
                </blockquote>
              </div>
              
              <div className="ml-8 pl-4 border-l-2 border-stone-100 py-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm ${
                    isPos ? 'bg-emerald-50 text-emerald-600' : isNeg ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-600'
                  }`}>
                    {itemType}
                  </span>
                </div>
                <p className="text-[13px] text-stone-500 leading-relaxed">
                  {item.reason}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
