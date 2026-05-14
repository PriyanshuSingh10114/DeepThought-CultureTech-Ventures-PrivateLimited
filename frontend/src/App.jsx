import { useState } from 'react';
import { analyzeTranscript } from './services/api';
import { MainLayout } from './components/layout/MainLayout';
import { WorkspaceHeader } from './components/workspace/WorkspaceHeader';
import { TranscriptPanel } from './components/workspace/TranscriptPanel';
import { AnalysisContainer } from './components/analysis/AnalysisContainer';
import { ShieldAlert } from 'lucide-react';

function App() {
  const [transcript, setTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = async () => {
    if (!transcript.trim()) {
      setError('Please enter a transcript to analyze.');
      return;
    }

    setIsLoading(true);
    setError(null);
    // Don't clear previous analysis immediately to allow smooth transition if we wanted, 
    // but clearing it makes the "Processing..." state more obvious.
    setAnalysis(null);

    try {
      const result = await analyzeTranscript(transcript);
      setAnalysis(result);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while analyzing.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewAnalysis = () => {
    setTranscript('');
    setAnalysis(null);
    setError(null);
  };

  return (
    <MainLayout onNewAnalysis={handleNewAnalysis}>
      <WorkspaceHeader />
      
      {error && (
        <div className="mb-6 p-4 bg-rose-50 border-l-4 border-rose-500 text-rose-800 text-sm rounded-r-md flex items-start shadow-sm">
          <ShieldAlert className="w-5 h-5 mr-3 flex-shrink-0 text-rose-600" />
          <p className="pt-0.5">{error}</p>
        </div>
      )}

      <div className="flex flex-col xl:flex-row items-start gap-6 xl:gap-8 mt-2">
        {/* Left Column: Input Panel */}
        <div className="w-full xl:w-[420px] 2xl:w-[480px] flex-shrink-0 flex flex-col h-[500px] md:h-[600px] xl:h-[calc(100vh-140px)] xl:sticky xl:top-8">
          <TranscriptPanel 
            transcript={transcript}
            setTranscript={setTranscript}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </div>

        {/* Right Column: Analysis Results */}
        <div className="w-full flex-1 flex flex-col min-w-0">
          <AnalysisContainer 
            analysis={analysis}
            isLoading={isLoading}
          />
        </div>
      </div>
    </MainLayout>
  );
}

export default App;

