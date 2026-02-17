import React from 'react';
import { Zap, Target, Award, Shield, Cpu, Globe } from 'lucide-react';

const About: React.FC = () => {
  const bentoItems = [
    {
      title: 'Full-Stack Mastery',
      desc: 'Expertise in modern T3 stack architectures.',
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      span: 'col-span-2 md:col-span-1',
      bg: 'bg-yellow-500/5'
    },
    {
      title: 'AI Native',
      desc: 'Integrating Gemini & OpenAI into production flows.',
      icon: <Cpu className="w-5 h-5 text-cyan-400" />,
      span: 'col-span-2 md:col-span-1',
      bg: 'bg-cyan-500/5'
    },
    {
      title: 'Global Delivery',
      desc: 'Optimized for international performance standards.',
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      span: 'col-span-2 md:col-span-2 lg:col-span-1',
      bg: 'bg-blue-500/5'
    }
  ];

  return (
    <section id="about" className="py-32 relative px-4 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Visual Profile Block */}
          <div className="lg:col-span-5 relative group order-2 lg:order-1">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[2.5rem] opacity-20 blur-2xl group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative rounded-[2.5rem] border border-white/10 bg-slate-900 overflow-hidden shadow-2xl">
              <div className="aspect-[4/5] relative">
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Technical Excellence" 
                  className="w-full h-full object-cover grayscale-[100%] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
                {/* Floating Info */}
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
                   <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 text-cyan-400">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm tracking-tight">BSIT Scholar</h4>
                        <p className="text-xs text-slate-500 uppercase tracking-widest">Sir Syed University</p>
                      </div>
                   </div>
                   <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 w-[65%] shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content Block */}
          <div className="lg:col-span-7 space-y-12 order-1 lg:order-2">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center">
                   <Target className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-cyan-400 font-tech text-xs tracking-[0.5em] uppercase font-bold">The Core Mission</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold font-tech text-white leading-tight">
                Architecting <span className="text-slate-500 italic font-light">The Next</span> Gen Web
              </h2>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-light">
                I don't just write code; I engineer digital assets that solve complex business problems. Based in <span className="text-white font-medium">Karachi</span>, I work with global standards to deliver high-performance, AI-driven solutions that scale.
              </p>
            </div>

            {/* Bento Skills Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {bentoItems.map((item, idx) => (
                <div key={idx} className={`${item.span} ${item.bg} p-6 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500 group cursor-default`}>
                   <div className="mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    {item.icon}
                   </div>
                   <h4 className="text-white font-bold text-base mb-2">{item.title}</h4>
                   <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
              
              <div className="col-span-2 p-8 bg-slate-900/50 border border-white/5 rounded-3xl flex flex-col md:flex-row items-center gap-8 group">
                 <div className="flex-1 space-y-2">
                    <h4 className="text-white font-bold text-lg flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      Production Security
                    </h4>
                    <p className="text-slate-500 text-sm">Every deployment undergoes a multi-layer security audit and performance stress test to ensure enterprise-grade stability.</p>
                 </div>
                 <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-bold">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-slate-950 bg-cyan-600 flex items-center justify-center text-[10px] text-white font-bold">+5</div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;