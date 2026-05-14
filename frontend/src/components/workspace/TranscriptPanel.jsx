
import { Play } from 'lucide-react';

export const TranscriptPanel = ({ transcript, setTranscript, onAnalyze, isLoading }) => {
  const wordCount = transcript.trim().split(/\s+/).filter(word => word.length > 0).length;

  return (
    <div className="bg-white rounded-xl border border-stone-200/80 shadow-[var(--shadow-card)] overflow-hidden flex flex-col h-full transition-shadow hover:shadow-[var(--shadow-hover)]">
      <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-[#faf9f8]">
        <h3 className="text-[13px] font-bold tracking-wide text-stone-800 uppercase">Session Transcript</h3>
        <span className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase bg-stone-100 px-2 py-0.5 rounded">{wordCount} words</span>
      </div>
      
      <div className="flex-1 flex flex-col relative bg-white">
        <textarea
          className="flex-1 w-full bg-transparent text-stone-700 text-sm leading-loose resize-none outline-none placeholder:text-stone-300 p-6"
          placeholder="[00:00] Intern: So, I noticed you were struggling with the assignment last week. How did you feel about the feedback I gave?&#10;&#10;[00:15] Client: I don't know, it felt a bit harsh. I was trying my best.&#10;&#10;[00:22] Intern: I understand it might have felt harsh, but the rubric requires a certain level of detail..."
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          disabled={isLoading}
          spellCheck={false}
        />
        
        {/* Footer Area with button */}
        <div className="p-4 border-t border-stone-100 bg-white/90 backdrop-blur flex justify-end">
          <button
            onClick={onAnalyze}
            disabled={isLoading || wordCount === 0}
            className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 active:bg-stone-950 disabled:bg-stone-200 disabled:text-stone-400 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all disabled:cursor-not-allowed shadow-sm"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-stone-400 border-t-white rounded-full animate-spin" />
                Analyzing...
              </span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Run Analysis
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
