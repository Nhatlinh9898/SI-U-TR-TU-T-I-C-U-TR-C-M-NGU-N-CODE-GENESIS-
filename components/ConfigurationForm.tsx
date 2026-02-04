import React, { useState } from 'react';
import { RefactorConfig } from '../types';

interface ConfigurationFormProps {
  onConfirm: (config: RefactorConfig) => void;
}

const ConfigurationForm: React.FC<ConfigurationFormProps> = ({ onConfirm }) => {
  const [config, setConfig] = useState<RefactorConfig>({
    targetLanguage: 'Python',
    refactorStrategy: 'Clean Code & Optimization',
    namingConvention: 'snake_case',
    targetFramework: 'FastAPI',
    architecture: 'Modular Monolith',
    additionalInstructions: ''
  });

  const handleChange = (field: keyof RefactorConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    onConfirm(config);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fadeIn">
      <div className="glass-panel rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 border-b border-cyber-600 pb-4">
          <span className="text-cyber-purple">02.</span> THIẾT LẬP MA TRẬN TÁI SINH (CONFIGURATION)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Target Language */}
          <div className="group">
            <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-3">
              1. Ngôn ngữ Đích (Target Language)
            </label>
            <div className="relative">
              <select
                value={config.targetLanguage}
                onChange={(e) => handleChange('targetLanguage', e.target.value)}
                className="w-full bg-cyber-800 border border-cyber-600 text-white rounded p-4 appearance-none focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
              >
                <option value="Python">Python (Modern 3.10+)</option>
                <option value="TypeScript">TypeScript (Strict Mode)</option>
                <option value="Go">Go (Golang)</option>
                <option value="Rust">Rust (Safe & Fast)</option>
                <option value="JavaScript">JavaScript (ES6+)</option>
                <option value="C#">C# (.NET 8)</option>
                <option value="Java">Java (Spring Boot)</option>
                <option value="Dart">Dart (Flutter)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyber-accent pointer-events-none">▼</div>
            </div>
          </div>

          {/* Refactor Strategy */}
          <div className="group">
            <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-3">
              2. Chiến lược Refactor (Strategy)
            </label>
            <div className="relative">
              <select
                value={config.refactorStrategy}
                onChange={(e) => handleChange('refactorStrategy', e.target.value)}
                className="w-full bg-cyber-800 border border-cyber-600 text-white rounded p-4 appearance-none focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
              >
                <option value="Clean Code & Optimization">Clean Code & Tối ưu hiệu năng</option>
                <option value="Modernization">Hiện đại hóa (Upgrade Syntax)</option>
                <option value="Security Hardening">Bảo mật hóa & Vá lỗi</option>
                <option value="Testability">Tối ưu cho Unit Testing</option>
                <option value="Architecture Migration">Chuyển đổi Kiến trúc (Migration)</option>
                <option value="Minimalist">Tối giản hóa (Simplification)</option>
                <option value="Documentation">Bổ sung Comment & Tài liệu</option>
                <option value="Error Handling">Tăng cường xử lý lỗi (Robustness)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyber-accent pointer-events-none">▼</div>
            </div>
          </div>

          {/* Naming Convention */}
          <div className="group">
            <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-3">
              3. Quy tắc Đặt tên (Naming Style)
            </label>
            <div className="relative">
              <select
                value={config.namingConvention}
                onChange={(e) => handleChange('namingConvention', e.target.value)}
                className="w-full bg-cyber-800 border border-cyber-600 text-white rounded p-4 appearance-none focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
              >
                <option value="snake_case">snake_case (python_style)</option>
                <option value="camelCase">camelCase (jsStyle)</option>
                <option value="PascalCase">PascalCase (ClassStyle)</option>
                <option value="kebab-case">kebab-case (url-style)</option>
                <option value="UPPER_CASE">UPPER_CASE (CONSTANTS)</option>
                <option value="hungarian">Hungarian Notation (strName)</option>
                <option value="smart_mix">Smart Mix (AI quyết định)</option>
                <option value="preserve">Giữ nguyên (Preserve Original)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyber-accent pointer-events-none">▼</div>
            </div>
          </div>

          {/* Target Framework */}
          <div className="group">
            <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-3">
              4. Framework Mục tiêu (Target Framework)
            </label>
            <div className="relative">
              <select
                value={config.targetFramework}
                onChange={(e) => handleChange('targetFramework', e.target.value)}
                className="w-full bg-cyber-800 border border-cyber-600 text-white rounded p-4 appearance-none focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
              >
                <option value="None">Không dùng Framework (Pure)</option>
                <option value="React">React.js</option>
                <option value="Next.js">Next.js</option>
                <option value="FastAPI">FastAPI (Python)</option>
                <option value="Django">Django (Python)</option>
                <option value="Spring Boot">Spring Boot (Java)</option>
                <option value="Express">Express.js</option>
                <option value="NestJS">NestJS</option>
                <option value=".NET Core">.NET Core</option>
                <option value="Flutter">Flutter</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyber-accent pointer-events-none">▼</div>
            </div>
          </div>

           {/* Architecture */}
           <div className="group">
            <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-3">
              5. Kiến trúc Hệ thống (Architecture)
            </label>
            <div className="relative">
              <select
                value={config.architecture}
                onChange={(e) => handleChange('architecture', e.target.value)}
                className="w-full bg-cyber-800 border border-cyber-600 text-white rounded p-4 appearance-none focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
              >
                <option value="Modular Monolith">Modular Monolith</option>
                <option value="Microservices">Microservices Ready</option>
                <option value="MVC">MVC (Model-View-Controller)</option>
                <option value="Clean Architecture">Clean Architecture</option>
                <option value="Hexagonal">Hexagonal (Ports & Adapters)</option>
                <option value="Serverless">Serverless Function</option>
                <option value="Event Driven">Event Driven</option>
                <option value="Simple Script">Simple Script (Flat)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyber-accent pointer-events-none">▼</div>
            </div>
          </div>
        </div>

        {/* Additional Instructions */}
        <div className="mt-8">
          <label className="block text-cyber-accent text-xs font-bold uppercase tracking-widest mb-3">
            6. Yêu cầu Đặc biệt khác (Optional)
          </label>
          <textarea
            value={config.additionalInstructions}
            onChange={(e) => handleChange('additionalInstructions', e.target.value)}
            className="w-full h-32 bg-cyber-800 border border-cyber-600 rounded p-4 text-white focus:border-cyber-accent focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all resize-none"
            placeholder="Ví dụ: Thêm docstring chuẩn Google, tách class User ra file riêng, loại bỏ magic numbers..."
          ></textarea>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            onClick={handleSubmit}
            className={`
              relative px-12 py-4 bg-cyber-accent text-black font-black uppercase tracking-widest text-lg rounded-sm
              hover:bg-white hover:shadow-[0_0_30px_rgba(0,240,255,0.8)] transition-all duration-300 transform hover:-translate-y-1
              overflow-hidden shadow-[0_0_15px_rgba(0,240,255,0.5)]
            `}
          >
            TIẾN HÀNH TÁI CẤU TRÚC
          </button>
        </div>

      </div>
    </div>
  );
};

export default ConfigurationForm;
