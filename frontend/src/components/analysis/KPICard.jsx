
import { Activity } from 'lucide-react';

export const KPICard = ({ mapping }) => {
  if (!mapping || mapping.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-stone-200/80 shadow-[var(--shadow-card)] overflow-hidden flex flex-col h-full transition-shadow hover:shadow-[var(--shadow-hover)]">
      <div className="px-6 py-4 border-b border-stone-100 flex items-center gap-2 bg-[#faf9f8]">
        <Activity className="w-4 h-4 text-stone-400" />
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Operational KPIs</h3>
      </div>
      
      <div className="p-6 flex-1 flex flex-col justify-center">
        <div className="space-y-3">
          {mapping.map((item, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-stone-50/50 border border-stone-100 hover:bg-stone-50 transition-colors gap-3">
              <div className="flex-1">
                <span className="inline-block px-2 py-1 bg-stone-200/50 text-stone-700 text-xs font-semibold rounded mb-1.5">
                  {item.kpi}
                </span>
                <p className="text-xs text-stone-500 leading-relaxed pr-4">
                  {item.reason}
                </p>
              </div>
              <div className="hidden sm:block w-1.5 h-8 bg-stone-200 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
