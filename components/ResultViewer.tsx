import React, { useState } from 'react';
import { RefactorResult } from '../types';

interface ResultViewerProps {
  result: RefactorResult;
  onReset: () => void;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'refactored' | 'original'>('refactored');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.refactored);
    alert('Đã sao chép code mới!');
  };

  const speakExplanation = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(result.explanation);
    utterance.lang = 'vi-VN';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    
    // Attempt to find a better voice if available (though browser dependent)
    const voices = window.speechSynthesis.getVoices();
    const vietVoice = voices.find(v => v.lang.includes('vi'));
    if (vietVoice) utterance.voice = vietVoice;

    utterance.onend = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-fadeIn pb-20">
      
      {/* Success Banner */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyber-accent font-orbitron mb-4">
          REFACTORING COMPLETE
        </h2>
        <p className="text-gray-400 text-sm tracking-widest uppercase">Quá trình tái sinh mã nguồn đã hoàn tất thành công</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Explanation Panel - Voice Studio Pro */}
        <div className="lg:col-span-1 space-y-6">
           <div className="glass-panel p-6 rounded-xl border-l-4 border-cyber-pink">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-xl font-bold text-white">TRỢ LÝ AI (VOICE STUDIO)</h3>
               <button 
                 onClick={speakExplanation}
                 className={`p-2 rounded-full transition-all ${isSpeaking ? 'bg-cyber-pink animate-pulse text-white' : 'bg-cyber-800 text-cyber-accent hover:bg-cyber-600'}`}
                 title="Đọc giải thích"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                 </svg>
               </button>
             </div>
             <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
               {result.explanation}
             </p>
             <div className="mt-4 flex gap-2">
                <button className="text-xs bg-cyber-800 px-3 py-1 rounded text-gray-400 hover:text-white">x1.0</button>
                <button className="text-xs bg-cyber-800 px-3 py-1 rounded text-gray-400 hover:text-white">x1.5</button>
             </div>
           </div>

           <div className="glass-panel p-6 rounded-xl text-center">
             <button 
                onClick={onReset}
                className="w-full py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-all rounded uppercase font-bold tracking-wider text-sm"
              >
               Tạo dự án mới
             </button>
           </div>
        </div>

        {/* Code Editor View */}
        <div className="lg:col-span-2 glass-panel rounded-xl overflow-hidden flex flex-col h-[600px]">
          <div className="flex bg-cyber-900 border-b border-cyber-600">
            <button 
              onClick={() => setActiveTab('refactored')}
              className={`flex-1 py-4 text-center font-bold text-sm tracking-wider transition-colors ${activeTab === 'refactored' ? 'bg-cyber-800 text-cyber-accent border-b-2 border-cyber-accent' : 'text-gray-500 hover:text-gray-300'}`}
            >
              MÃ NGUỒN MỚI (NEW)
            </button>
            <button 
              onClick={() => setActiveTab('original')}
              className={`flex-1 py-4 text-center font-bold text-sm tracking-wider transition-colors ${activeTab === 'original' ? 'bg-cyber-800 text-cyber-pink border-b-2 border-cyber-pink' : 'text-gray-500 hover:text-gray-300'}`}
            >
              MÃ NGUỒN GỐC (ORIGINAL)
            </button>
          </div>

          <div className="flex-1 relative bg-[#1e1e1e]">
             <textarea 
                readOnly
                className="w-full h-full bg-transparent text-gray-300 p-6 font-mono text-sm resize-none focus:outline-none leading-6"
                value={activeTab === 'refactored' ? result.refactored : result.original}
             ></textarea>
             
             {activeTab === 'refactored' && (
               <button 
                onClick={handleCopy}
                className="absolute top-4 right-4 bg-cyber-accent text-black px-4 py-2 rounded font-bold text-xs hover:bg-white transition-colors shadow-lg"
               >
                 COPY CODE
               </button>
             )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultViewer;
