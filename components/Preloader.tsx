import React, { useEffect, useState } from 'react';

const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-12">
        <div className="w-24 h-24 rounded-full border border-white/5 flex items-center justify-center relative">
          <div className="absolute inset-0 border-t-2 border-cyan-500 rounded-full animate-spin"></div>
          <span className="text-white font-tech text-sm font-bold">{progress}%</span>
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-4xl font-bold font-tech text-white tracking-tighter glow-text">
          FAIQ <span className="text-cyan-400">KHAN</span>
        </h2>
        <div className="h-1 w-64 bg-slate-900 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-cyan-500 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(34,211,238,0.5)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-[10px] font-tech text-slate-600 uppercase tracking-[0.6em] animate-pulse">
          Calibrating Neural Systems
        </p>
      </div>

      <div className="absolute bottom-10 left-10 text-[8px] font-tech text-slate-800 uppercase tracking-[0.5em]">
        Proprietary OS v2.5.0-LTS
      </div>
    </div>
  );
};

export default Preloader;