import { useState } from 'react';
import { MessageSquare, Copy, Check } from 'lucide-react';

export const FollowUpCard = ({ questions }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!questions || questions.length === 0) return null;

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-stone-200/80 shadow-[var(--shadow-card)] overflow-hidden h-full transition-shadow hover:shadow-[var(--shadow-hover)]">
      <div className="px-6 py-4 border-b border-stone-100 flex items-center gap-2 bg-[#faf9f8]">
        <MessageSquare className="w-4 h-4 text-stone-400" />
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Suggested Follow-ups</h3>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {questions.map((item, index) => (
            <div key={index} className="group relative">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-stone-50 border border-transparent hover:border-stone-200 hover:bg-stone-50/80 transition-all pr-12">
                <div className="w-5 h-5 rounded bg-stone-200 flex items-center justify-center text-[10px] font-bold text-stone-600 flex-shrink-0 mt-0.5">
                  {index + 1}
                </div>
                <p className="text-sm text-stone-700 leading-relaxed font-medium">
                  {item}
                </p>
              </div>
              
              <button
                onClick={() => handleCopy(item, index)}
                className="absolute top-3 right-3 p-1.5 rounded-md text-stone-400 hover:text-stone-700 hover:bg-white border border-transparent hover:border-stone-200 transition-all opacity-0 group-hover:opacity-100 shadow-sm"
                title="Copy question"
              >
                {copiedIndex === index ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
