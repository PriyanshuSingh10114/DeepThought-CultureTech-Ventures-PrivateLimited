
import { Sidebar } from './Sidebar';

export const MainLayout = ({ children, onNewAnalysis }) => {
  return (
    <div className="min-h-screen bg-stone-50 flex font-sans selection:bg-stone-200 selection:text-stone-900 text-stone-800">
      <Sidebar onNewAnalysis={onNewAnalysis} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Mobile Header (visible only on small screens) */}
        <header className="md:hidden bg-white/80 backdrop-blur-md border-b border-stone-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold text-stone-900 tracking-tight">Trinethra</h1>
            <span className="text-[10px] bg-stone-200/50 text-stone-600 px-1.5 py-0.5 rounded font-medium">Workspace</span>
          </div>
          <button 
            onClick={onNewAnalysis}
            className="text-xs font-semibold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-md transition-colors"
          >
            New
          </button>
        </header>

        {/* Main scrollable area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1400px] mx-auto w-full px-4 py-6 md:px-8 md:py-10 lg:px-12 lg:py-12 flex flex-col h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
