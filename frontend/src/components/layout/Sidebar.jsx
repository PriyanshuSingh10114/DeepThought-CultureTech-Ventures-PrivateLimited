
import { Plus, Clock, LayoutDashboard, Settings, HelpCircle, FileText } from 'lucide-react';

export const Sidebar = ({ onNewAnalysis }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-stone-100/50 border-r border-stone-200 hidden md:flex flex-col h-screen sticky top-0">
      {/* Brand / Logo Area */}
      <div className="p-5 flex items-center gap-3 border-b border-stone-200/60">
        <div className="bg-stone-800 p-1.5 rounded-md shadow-sm">
          <LayoutDashboard className="w-5 h-5 text-stone-50" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-stone-900 leading-tight">Trinethra</h1>
          <p className="text-[10px] text-stone-500 font-medium uppercase tracking-wider">Analysis Workspace</p>
        </div>
      </div>

      {/* Primary Action */}
      <div className="p-4">
        <button 
          onClick={onNewAnalysis}
          className="w-full flex items-center justify-center gap-2 bg-white border border-stone-300 hover:border-stone-400 text-stone-700 shadow-sm rounded-md py-2 px-3 text-sm font-medium transition-all"
        >
          <Plus className="w-4 h-4" />
          New Analysis
        </button>
      </div>

      {/* Navigation / History */}
      <nav className="flex-1 overflow-y-auto p-4 pt-0">
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3 px-1">Recent Sessions</h2>
          <div className="space-y-1">
            {/* Mock History Items */}
            <button className="w-full flex items-start gap-3 px-2 py-2 text-left rounded-md hover:bg-stone-200/50 text-stone-700 text-sm group transition-colors">
              <FileText className="w-4 h-4 mt-0.5 text-stone-400 group-hover:text-stone-600" />
              <div className="truncate">
                <span className="block truncate font-medium">Intern A - Intake Session</span>
                <span className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" /> 2 hours ago
                </span>
              </div>
            </button>
            <button className="w-full flex items-start gap-3 px-2 py-2 text-left rounded-md hover:bg-stone-200/50 text-stone-700 text-sm group transition-colors">
              <FileText className="w-4 h-4 mt-0.5 text-stone-400 group-hover:text-stone-600" />
              <div className="truncate">
                <span className="block truncate font-medium">Intern B - Follow-up</span>
                <span className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" /> Yesterday
                </span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-stone-200/60 mt-auto">
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-2 py-2 text-left rounded-md hover:bg-stone-200/50 text-stone-600 text-sm transition-colors">
            <Settings className="w-4 h-4 text-stone-400" />
            Workspace Settings
          </button>
          <button className="w-full flex items-center gap-3 px-2 py-2 text-left rounded-md hover:bg-stone-200/50 text-stone-600 text-sm transition-colors">
            <HelpCircle className="w-4 h-4 text-stone-400" />
            Review Guidelines
          </button>
        </div>
        
        {/* User Profile Mock */}
        <div className="mt-4 pt-4 border-t border-stone-200/60 flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-stone-300 flex items-center justify-center text-xs font-medium text-stone-600">
            SR
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-stone-800 truncate">Senior Reviewer</p>
            <p className="text-xs text-stone-500 truncate">Operations Team</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
