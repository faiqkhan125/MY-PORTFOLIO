import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, ArrowRight, Terminal, Download, Sparkles } from 'lucide-react';
import { downloadResume } from '../utils/resume';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation
      gsap.from('.hero-badge', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' });
      gsap.from('.hero-title', { opacity: 0, y: 40, duration: 1, delay: 0.2, ease: 'power4.out' });
      gsap.from('.hero-desc', { opacity: 0, y: 30, duration: 1, delay: 0.4, ease: 'power3.out' });
      gsap.from('.hero-btns', { opacity: 0, scale: 0.9, duration: 0.8, delay: 0.6, ease: 'back.out(1.7)' });
      
      // Floating Terminal Animation
      gsap.to('.hero-terminal', {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, containerRef);

    // Mouse follow effect for the background glow
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth) * 100;
      const y = (clientY / window.innerHeight) * 100;
      gsap.to(bgRef.current, {
        background: `radial-gradient(circle at ${x}% ${y}%, rgba(8, 145, 178, 0.15) 0%, transparent 50%)`,
        duration: 0.5
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleHireMeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.querySelector('input[name="user_name"]') as HTMLInputElement;
      if (nameInput) setTimeout(() => nameInput.focus(), 800);
    }
  };

  const handleViewWorkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-6">
      <div ref={bgRef} className="absolute inset-0 pointer-events-none transition-opacity duration-1000"></div>
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-cyan-500/20 text-cyan-400 text-[10px] font-tech font-bold uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
          <Sparkles className="w-3 h-3 animate-pulse" />
          Available for Global Opportunities
        </div>

        <h1 className="hero-title text-6xl md:text-8xl lg:text-9xl font-bold font-tech text-white leading-[0.9] tracking-tighter mb-8 glow-text">
          CRAFTING <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 italic font-light">DIGITAL</span><br />
          EXCELLENCE
        </h1>

        <p className="hero-desc text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          I am <span className="text-white font-medium underline decoration-cyan-500/50 underline-offset-4">Faiq Khan</span>. A high-performance engineer specialized in building scalable AI systems and pixel-perfect web experiences.
        </p>

        <div className="hero-btns flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={handleViewWorkClick}
            className="group relative px-10 py-5 bg-white text-slate-950 font-bold rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 flex items-center gap-3 shadow-[0_20px_50px_rgba(255,255,255,0.15)]"
          >
            Explore Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex gap-4">
            <button
              onClick={handleHireMeClick}
              className="px-10 py-5 bg-slate-900/50 border border-white/10 hover:border-cyan-500/50 text-white font-bold rounded-2xl transition-all duration-300 backdrop-blur-md hover:shadow-[0_0_30px_rgba(8,145,178,0.2)]"
            >
              Hire Me
            </button>
            <button
              onClick={() => downloadResume()}
              className="group p-5 bg-slate-900/50 border border-white/10 hover:border-cyan-500/50 text-cyan-400 rounded-2xl transition-all duration-300 backdrop-blur-md"
              title="Download Technical Dossier"
            >
              <Download className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="hero-terminal mt-20 hidden lg:block w-full max-w-3xl transform rotate-x-12">
        <div className="bg-slate-900/80 backdrop-blur-2xl rounded-2xl border border-white/10 overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
          <div className="bg-slate-800/50 px-5 py-3 flex items-center justify-between border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30"></div>
            </div>
            <div className="text-[10px] text-slate-500 font-tech uppercase tracking-widest">faiq_kernel.sys</div>
          </div>
          <div className="p-8 font-mono text-sm space-y-3">
            <div className="flex gap-3">
              <span className="text-cyan-500">➜</span>
              <span className="text-slate-300">faiq --version</span>
            </div>
            <div className="text-green-400 pl-6">v2.5.0-stable (Enterprise Build)</div>
            <div className="flex gap-3">
              <span className="text-cyan-500">➜</span>
              <span className="text-slate-300">faiq --locate-mission</span>
            </div>
            <div className="text-blue-300 pl-6">Status: Searching for high-impact challenges...</div>
            <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase">Core Stack</div>
                <div className="text-xs text-white">Next.js / AI / TS</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase">Experience</div>
                <div className="text-xs text-white">Full-Stack Architect</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase">Location</div>
                <div className="text-xs text-white">Karachi, PK (GMT+5)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
};

export default Hero;