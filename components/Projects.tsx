import React from 'react';
import { Github, ExternalLink, Globe, Cpu, Layers, Terminal, ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "NeuralFlow AI",
      description: "Autonomous LLM agents integrated with corporate workflows for 40% efficiency boost in data processing.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop", 
      tags: ["Next.js", "Gemini", "Tailwind"],
      link: "https://vercel.com/faiqkhan125s-projects",
      platform: "Vercel",
      status: "Operational"
    },
    {
      title: "Zenith Dashboard",
      description: "Real-time enterprise resource monitoring with high-concurrency PostgreSQL backend architecture.",
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1000&auto=format&fit=crop",
      tags: ["React", "TypeScript", "Node.js"],
      link: "https://github.com/faiqkhan125",
      platform: "GitHub",
      status: "Active"
    },
    {
      title: "Nexus Core v2",
      description: "A high-performance personal ecosystem built on the edge, featuring sub-300ms global delivery.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop", 
      tags: ["GSAP", "Three.js", "Vite"],
      link: "https://app.netlify.com/teams/faiqkhan125/projects",
      platform: "Netlify",
      status: "Live"
    }
  ];

  return (
    <section id="projects" className="py-32 relative px-6 bg-slate-950">
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Modern Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-[10px] font-tech font-bold uppercase tracking-widest">Global Repository</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-bold font-tech text-white tracking-tighter leading-none">
              SELECTED <br /><span className="text-cyan-400">ARCHIVES</span>
            </h2>
            <p className="text-slate-400 max-w-lg text-lg font-light leading-relaxed">
              Proprietary digital architectures designed for performance, scalability, and seamless user interaction across the professional cloud.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a 
              href="https://github.com/faiqkhan125" 
              target="_blank" 
              className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-slate-950 font-bold transition-all hover:bg-cyan-400 hover:scale-105 active:scale-95 text-sm"
            >
              <Github className="w-4 h-4" /> Git Repos
            </a>
            <a 
              href="https://vercel.com/faiqkhan125s-projects" 
              target="_blank" 
              className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 border border-white/10 text-white font-bold transition-all hover:border-cyan-500/50 hover:scale-105 active:scale-95 text-sm"
            >
              <Globe className="w-4 h-4" /> Cloud Status
            </a>
          </div>
        </div>

        {/* Project Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative h-full flex flex-col bg-slate-900/30 rounded-[2.5rem] border border-white/5 overflow-hidden transition-all duration-700 hover:border-cyan-500/30 hover:shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
              
              {/* Card Media */}
              <div className="relative aspect-[16/11] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100 grayscale-[100%] group-hover:grayscale-0" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
                {/* Platform Tooltip */}
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-slate-950/80 backdrop-blur-md rounded-full border border-white/10">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                   <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">{project.platform}</span>
                </div>
              </div>

              {/* Card Data */}
              <div className="p-10 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 font-light italic">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-slate-400 text-[10px] font-bold uppercase tracking-wider group-hover:border-cyan-500/20 group-hover:text-cyan-400 transition-all">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a 
                  href={project.link} 
                  target="_blank" 
                  className="inline-flex items-center gap-3 text-white text-xs font-bold uppercase tracking-[0.3em] group-hover:text-cyan-400 transition-all"
                >
                  Initiate Inspection <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
              
              {/* Scanline Effect */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-500/50 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          ))}
        </div>

        {/* Global Stats Footer */}
        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <Terminal className="w-4 h-4 text-cyan-400" />
                 <span className="text-[10px] font-tech text-slate-500 uppercase tracking-widest">System_v2.5.8</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></div>
                 <span className="text-[10px] font-tech text-slate-500 uppercase tracking-widest">Nodes Active</span>
              </div>
           </div>
           <p className="text-[10px] font-tech text-slate-700 uppercase tracking-[0.4em]">Designed & Engineered for the Decentralized Web</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;