
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      degree: "BSIT - 4th Semester",
      institution: "Sir Syed University of Engineering and Technology",
      year: "2024 - 2028",
      grade: "3.3 CGPA",
      status: "Active Student",
      location: "Karachi, PK"
    },
    {
      degree: "Intermediate (Pre-Engineering)",
      institution: "Formen College Nazimabad",
      year: "2022 - 2024",
      grade: "65% Result",
      status: "Completed",
      location: "Karachi, PK"
    },
    {
      degree: "Matriculation (Computer Science)",
      institution: "Programmer Secondary School",
      year: "2020 - 2022",
      grade: "85% Grade A+",
      status: "Completed",
      location: "Karachi, PK"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.edu-card').forEach((card: any, i: number) => {
        gsap.from(card, {
          opacity: 0,
          x: i % 2 === 0 ? 100 : -100,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={containerRef} className="py-24 bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-tech text-white">
            Academic <span className="text-cyan-400">Voyage</span>
          </h2>
          <p className="text-slate-400">The structured foundation of my technical growth</p>
        </div>

        <div className="relative max-w-5xl mx-auto px-4">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-blue-500/50 to-transparent"></div>

          <div className="space-y-16">
            {steps.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-5/12 hidden md:block"></div>
                
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-2 border-cyan-500 flex items-center justify-center z-10 shadow-[0_0_20px_rgba(34,211,238,0.5)]">
                  <GraduationCap className="w-5 h-5 text-cyan-400" />
                </div>

                <div className="edu-card w-full md:w-5/12 ml-10 md:ml-0 group p-8 rounded-3xl border border-white/10 bg-slate-900/50 hover:bg-slate-900 hover:border-cyan-500/40 transition-all duration-500 transform hover:scale-[1.03] shadow-xl">
                  <div className="flex flex-wrap items-center justify-between mb-4 gap-2">
                    <span className="px-4 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold rounded-full border border-cyan-500/20 uppercase tracking-[0.2em]">
                      {item.year}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs uppercase font-tech">
                      <MapPin className="w-3 h-3 text-cyan-500" />
                      {item.location}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2 font-tech group-hover:text-cyan-400 transition-colors">{item.degree}</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{item.institution}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-cyan-400" />
                      <span className="text-white font-bold">{item.grade}</span>
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${item.status === 'Active Student' ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
