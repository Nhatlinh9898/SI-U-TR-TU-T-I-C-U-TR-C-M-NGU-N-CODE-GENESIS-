import React, { useState } from 'react';
import { FileData } from '../types';

interface UploadZoneProps {
  onFilesSelected: (files: FileData[]) => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onFilesSelected }) => {
  const [textInput, setTextInput] = useState('');
  const [fileName, setFileName] = useState('main.py');

  const handleStart = () => {
    if (!textInput.trim()) return;
    
    // Auto-detect simple language based on extension for demo
    let lang = 'python';
    if (fileName.endsWith('.js') || fileName.endsWith('.ts')) lang = 'typescript';
    if (fileName.endsWith('.java')) lang = 'java';
    if (fileName.endsWith('.cs')) lang = 'csharp';
    if (fileName.endsWith('.php')) lang = 'php';

    onFilesSelected([
      {
        name: fileName,
        content: textInput,
        language: lang
      }
    ]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fadeIn">
      <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden group">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-2 h-2 bg-cyber-accent"></div>
        <div className="absolute top-0 right-0 w-2 h-2 bg-cyber-accent"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 bg-cyber-accent"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 bg-cyber-accent"></div>
        
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-cyber-pink">01.</span> NHẬP DỮ LIỆU NGUỒN (SOURCE CODE)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-3 space-y-4">
            <div>
              <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-2">
                Tên File (Gồm đuôi mở rộng)
              </label>
              <input 
                type="text" 
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full bg-cyber-800 border border-cyber-600 rounded p-3 text-white focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all font-mono"
                placeholder="example: legacy_module.py"
              />
            </div>
            
            <div>
              <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-2">
                Dán Mã Nguồn Vào Đây
              </label>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="w-full h-64 bg-cyber-800 border border-cyber-600 rounded p-4 text-gray-300 font-mono text-sm focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all resize-none"
                placeholder="// Paste your legacy code here..."
              ></textarea>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleStart}
            disabled={!textInput.trim()}
            className={`
              relative px-10 py-4 bg-transparent border border-cyber-accent text-cyber-accent font-bold uppercase tracking-widest
              hover:bg-cyber-accent hover:text-black transition-all duration-300 transform hover:scale-105
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-cyber-accent
              group overflow-hidden
            `}
          >
            <span className="relative z-10">KÍCH HOẠT PARSER ENGINE</span>
            <div className="absolute inset-0 bg-cyber-accent opacity-0 group-hover:opacity-10 transition-opacity"></div>
          </button>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center opacity-60">
        <div className="p-4 border border-cyber-600 rounded bg-cyber-900/50">
          <div className="text-2xl mb-2">🐍</div>
          <div className="text-xs uppercase font-bold">Python Parser</div>
        </div>
        <div className="p-4 border border-cyber-600 rounded bg-cyber-900/50">
          <div className="text-2xl mb-2">☕</div>
          <div className="text-xs uppercase font-bold">Java AST</div>
        </div>
        <div className="p-4 border border-cyber-600 rounded bg-cyber-900/50">
          <div className="text-2xl mb-2">📘</div>
          <div className="text-xs uppercase font-bold">TypeScript Graph</div>
        </div>
        <div className="p-4 border border-cyber-600 rounded bg-cyber-900/50">
          <div className="text-2xl mb-2">🐘</div>
          <div className="text-xs uppercase font-bold">PHP Legacy</div>
        </div>
      </div>
    </div>
  );
};

export default UploadZone;
