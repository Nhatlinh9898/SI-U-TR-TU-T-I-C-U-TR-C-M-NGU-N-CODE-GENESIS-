import React, { useState } from 'react';
import Header from './components/Header';
import UploadZone from './components/UploadZone';
import AnalysisVisualizer from './components/AnalysisVisualizer';
import ConfigurationForm from './components/ConfigurationForm';
import ResultViewer from './components/ResultViewer';
import { AppState, FileData, RefactorConfig, RefactorResult } from './types';
import { analyzeAndRefactorCode } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [files, setFiles] = useState<FileData[]>([]);
  const [config, setConfig] = useState<RefactorConfig | null>(null);
  const [result, setResult] = useState<RefactorResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = (selectedFiles: FileData[]) => {
    setFiles(selectedFiles);
    setAppState(AppState.ANALYSIS);
  };

  const handleAnalysisComplete = () => {
    setAppState(AppState.CONFIG);
  };

  const handleConfigConfirm = async (selectedConfig: RefactorConfig) => {
    setConfig(selectedConfig);
    setAppState(AppState.PROCESSING);
    setError(null);

    try {
      const refactorResult = await analyzeAndRefactorCode(files, selectedConfig);
      setResult(refactorResult);
      setAppState(AppState.RESULT);
    } catch (err) {
      console.error(err);
      setError("Đã xảy ra lỗi trong quá trình kết nối với Core AI. Vui lòng kiểm tra API Key và thử lại.");
      setAppState(AppState.CONFIG);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setConfig(null);
    setResult(null);
    setError(null);
    setAppState(AppState.UPLOAD);
  };

  return (
    <div className="min-h-screen bg-cyber-900 text-white pb-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      <div className="fixed -top-[20%] -right-[20%] w-[50%] h-[50%] bg-cyber-purple opacity-10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="fixed top-[40%] -left-[10%] w-[40%] h-[40%] bg-cyber-accent opacity-5 blur-[120px] rounded-full pointer-events-none"></div>

      <Header />

      <main className="relative z-20 max-w-7xl mx-auto mt-6">
        
        {/* Error Notification */}
        {error && (
          <div className="mb-8 p-4 bg-red-900/50 border border-red-500 rounded text-center text-red-200 animate-fadeIn">
            ⚠️ {error}
          </div>
        )}

        {/* State Rendering */}
        {appState === AppState.UPLOAD && (
          <UploadZone onFilesSelected={handleFilesSelected} />
        )}

        {appState === AppState.ANALYSIS && (
          <AnalysisVisualizer onComplete={handleAnalysisComplete} />
        )}

        {appState === AppState.CONFIG && (
          <ConfigurationForm onConfirm={handleConfigConfirm} />
        )}

        {appState === AppState.PROCESSING && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
             <div className="w-16 h-16 border-4 border-cyber-accent border-t-transparent rounded-full animate-spin"></div>
             <p className="mt-6 text-cyber-accent text-lg font-bold tracking-widest animate-pulse">
               AI REFRACTORING ENGINE IS RUNNING...
             </p>
             <p className="mt-2 text-gray-500 text-sm">Đang tái cấu trúc mã nguồn. Vui lòng đợi...</p>
          </div>
        )}

        {appState === AppState.RESULT && result && (
          <ResultViewer result={result} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full py-2 bg-cyber-900/80 backdrop-blur-md border-t border-cyber-600 text-center z-50">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">
          Powered by Gemini 2.5 Flash • Developed by Linh Master AI
        </p>
      </footer>
    </div>
  );
};

export default App;
