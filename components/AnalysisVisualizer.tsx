import React, { useEffect, useState } from 'react';

interface AnalysisVisualizerProps {
  onComplete: () => void;
}

const logMessages = [
  "Đang khởi động AST Parser Core...",
  "Đang tải module ngữ nghĩa...",
  "Phát hiện cấu trúc Legacy...",
  "Xây dựng đồ thị phụ thuộc (Dependency Graph)...",
  "Phân tích luồng dữ liệu (Data Flow Analysis)...",
  "Kiểm tra lỗ hổng bảo mật tiềm ẩn...",
  "Đang lập bản đồ Logic...",
  "Hoàn tất phân tích cấu trúc."
];

const AnalysisVisualizer: React.FC<AnalysisVisualizerProps> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentStep = 0;
    
    const interval = setInterval(() => {
      if (currentStep >= logMessages.length) {
        clearInterval(interval);
        setTimeout(onComplete, 1000);
        return;
      }

      setLogs(prev => [...prev, logMessages[currentStep]]);
      setProgress(((currentStep + 1) / logMessages.length) * 100);
      currentStep++;
    }, 800);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[500px]">
      <div className="relative w-64 h-64 mb-10">
        {/* Core Ring */}
        <div className="absolute inset-0 border-4 border-cyber-800 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-cyber-accent rounded-full animate-spin"></div>
        
        {/* Middle Ring */}
        <div className="absolute inset-4 border-4 border-cyber-800 rounded-full"></div>
        <div className="absolute inset-4 border-r-4 border-cyber-pink rounded-full animate-spin [animation-duration:3s]"></div>

        {/* Inner Ring */}
        <div className="absolute inset-8 border-4 border-cyber-800 rounded-full"></div>
        <div className="absolute inset-8 border-b-4 border-cyber-purple rounded-full animate-spin [animation-duration:1.5s]"></div>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-4xl font-black text-white font-orbitron">{Math.round(progress)}%</span>
          <span className="text-xs text-cyber-accent uppercase tracking-widest mt-2">Scanning</span>
        </div>
      </div>

      <div className="w-full max-w-2xl bg-cyber-900 border border-cyber-600 rounded p-6 font-mono text-sm h-48 overflow-y-auto relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-accent to-cyber-pink animate-pulse"></div>
        {logs.map((log, index) => (
          <div key={index} className="mb-2 flex items-center gap-2 animate-fadeIn">
            <span className="text-cyber-pink text-xs">[{new Date().toLocaleTimeString()}]</span>
            <span className="text-cyber-accent">❯</span>
            <span className="text-gray-300">{log}</span>
          </div>
        ))}
        <div className="animate-pulse text-cyber-accent">_</div>
      </div>
    </div>
  );
};

export default AnalysisVisualizer;
