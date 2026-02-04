import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-10 relative z-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-cyber-accent opacity-20 blur-[100px] rounded-full pointer-events-none"></div>
      
      <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent via-white to-cyber-pink font-orbitron tracking-wider text-center drop-shadow-[0_0_15px_rgba(0,240,255,0.5)] mb-2">
        CODE GENESIS
      </h1>
      
      <p className="text-cyber-accent text-sm md:text-lg tracking-[0.3em] font-light uppercase opacity-80 animate-pulse-fast text-center">
        HỆ THỐNG TÁI SINH MÃ NGUỒN ĐA THỰC TẠI
      </p>
      
      <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-cyber-accent to-transparent mt-6"></div>
    </div>
  );
};

export default Header;
