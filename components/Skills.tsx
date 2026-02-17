
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layout, Server, Globe, Bot, Terminal, Box, Database, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const technicalSkills = [
    { name: 'React / Next.js', level: 90, icon: <Layout className="w-5 h-5" /> },
    { name: 'TypeScript / JS', level: 85, icon: <Terminal className="w-5 h-5" /> },
    { name: 'Tailwind CSS', level: 95, icon: <Globe className="w-5 h-5" /> },
    { name: 'Node.js / API', level: 75, icon: <Server className="w-5 h-5" /> },
    { name: 'AI Integration', level: 80, icon: <Bot className="w-5 h-5" /> },
    { name: 'Cloud Ops', level: 85, icon: <Box className="w-5 h-5" /> },
    { name: 'Architecture', level: 70, icon: <Database className="w-5 h-5" /> },
    { name: 'Security', level: 75, icon: <Shield className="w-5 h-5" /> },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.skill-bar-inner').forEach((bar: any) => {
        gsap.fromTo(bar, 
          { width: '0%' }, 
          { 
            width: bar.dataset.level,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 95%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={containerRef} className="py-24 bg-slate-950 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="w-full lg:w-5/12 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="font-bold font-tech text-white">
                Technical <span className="text-cyan-400">Weaponry</span>
              </h2>
              <div className="h-1.5 w-20 bg-cyan-500 rounded-full mx-auto lg:mx-0"></div>
            </div>
            
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              Building applications properly — using best practices, optimized performance strategies, and production-ready standards.
            </p>

            <div className="space-y-4">
              <h4 className="text-white font-tech text-xs uppercase tracking-[0.3em]">Current Specialization</h4>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {['Next.js 15', 'ISR', 'Zustand', 'Prisma', 'PostgreSQL', 'Docker', 'AI SaaS'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-slate-900 border border-white/10 rounded-lg text-[10px] font-bold text-cyan-400 uppercase tracking-tight hover:border-cyan-500/50 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-7/12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4 sm:gap-6">
            {technicalSkills.map((skill, idx) => (
              <div key={idx} className="group p-5 sm:p-6 bg-slate-900/30 rounded-2xl border border-white/5 hover:border-cyan-500/20 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-800 rounded-lg text-cyan-400 group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </div>
                    <span className="text-white font-bold group-hover:text-cyan-400 transition-colors text-sm sm:text-base">{skill.name}</span>
                  </div>
                  <span className="text-cyan-400 font-tech text-xs sm:text-sm">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="skill-bar-inner h-full bg-gradient-to-r from-cyan-600 to-blue-500 rounded-full"
                    data-level={`${skill.level}%`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
