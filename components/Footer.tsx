
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-slate-500 text-sm font-tech tracking-widest">
          &copy; {new Date().getFullYear()} <span className="text-cyan-400">FAIQ KHAN</span>. ALL RIGHTS RESERVED. 
        </p>
        <p className="text-slate-600 text-xs mt-2 uppercase">Architected with Precision & AI-Focused Vision</p>
      </div>
    </footer>
  );
};

export default Footer;
