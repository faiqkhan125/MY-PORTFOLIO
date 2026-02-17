import React from 'react';
import { Briefcase, Code, Cloud, Users, CheckCircle2, Zap, Rocket, ShieldCheck, Target } from 'lucide-react';

const Experience: React.FC = () => {
  const focusPoints = [
    { title: "Next-Gen Web Architecture", icon: <Code />, text: "Scalable T3-Stack applications with sub-second response times and SEO dominance." },
    { title: "AI Integration & Agents", icon: <Briefcase />, text: "Custom LLM-powered automation agents that handle complex business workflows autonomously." },
    { title: "Enterprise SaaS Ops", icon: <Cloud />, text: "High-availability deployment pipelines on Vercel/AWS with zero-downtime mission status." },
    { title: "Digital Brand Strategy", icon: <Users />, text: "Conversion-optimized UI/UX designs that transform visitors into loyal brand advocates." }
  ];

  const workflow = [
    { icon: <Target className="w-6 h-6" />, title: "Audit", desc: "Syncing goals" },
    { icon: <Zap className="w-6 h-6" />, title: "Blueprint", desc: "Design & Logic" },
    { icon: <Rocket className="w-6 h-6" />, title: "Launch", desc: "Production ready" },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Scale", desc: "Growth support" }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-900/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-tech text-white">
            Solutions & <span className="text-cyan-400">Impact</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Engineering high-performance digital infrastructure for the next generation of industry leaders.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
          {focusPoints.map((point, idx) => (
            <div key={idx} className="group p-8 rounded-3xl bg-slate-900/50 border border-white/10 hover:border-cyan-500/40 hover:bg-slate-900 transition-all duration-500 text-center relative overflow-hidden shadow-xl">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-colors"></div>
              <div className="inline-flex p-4 bg-slate-800 rounded-2xl text-cyan-400 mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                {point.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-4 font-tech tracking-tight">{point.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{point.text}</p>
            </div>
          ))}
        </div>

        {/* Workflow Component */}
        <div className="mb-20">
           <h3 className="text-center text-white font-tech text-xs uppercase tracking-[0.4em] mb-12 opacity-60">Mission Protocol</h3>
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
             {workflow.map((item, i) => (
               <div key={i} className="flex flex-col items-center group">
                 <div className="w-16 h-16 rounded-full border border-cyan-500/20 flex items-center justify-center text-cyan-500 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/50 transition-all duration-500 mb-4 bg-slate-900/50">
                    {item.icon}
                 </div>
                 <h4 className="text-white font-bold font-tech text-sm mb-1">{item.title}</h4>
                 <p className="text-[10px] text-slate-500 uppercase tracking-widest">{item.desc}</p>
                 {i < 3 && <div className="hidden lg:block absolute h-px bg-cyan-500/20 w-full top-1/2 left-0 -z-10"></div>}
               </div>
             ))}
           </div>
        </div>

        {/* Why Choose Me */}
        <div className="max-w-4xl mx-auto p-10 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950 backdrop-blur-sm shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <CheckCircle2 className="text-cyan-400" />
            Core Philosophy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {[
              "Detail-oriented & Quality-focused",
              "Continuous Skill Advancement",
              "Scalable Systems Mindset",
              "Independent Problem Solver",
              "Practical Industry Implementation",
              "Business Goal Integration"
            ].map((ethic, idx) => (
              <div key={idx} className="flex items-center gap-3 group">
                <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full group-hover:scale-150 transition-transform shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
                <span className="text-slate-300 group-hover:text-white transition-colors">{ethic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;