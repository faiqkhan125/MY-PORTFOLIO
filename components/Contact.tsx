import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Facebook, Instagram, MessageSquare, Download, CheckCircle, Clock, Award } from 'lucide-react';
import { downloadResume } from '../utils/resume';

/* 
  EMAILJS SETUP INSTRUCTIONS:
  1. Go to https://www.emailjs.com/ and create a free account.
  2. In EmailJS dashboard:
     - Add a new Email Service (e.g., Gmail) → get SERVICE_ID
     - Create a new Email Template:
       - Subject: New Message from Portfolio Website
       - Content:
           From: {{user_name}}
           Email: {{user_email}}
           Service: {{project_type}}
           Message: {{user_message}}
       → get TEMPLATE_ID
     - Go to Account → API Keys → copy PUBLIC_KEY
*/
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', projectType: 'Web Development' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const emailjs = (window as any).emailjs;
    if (!emailjs) {
        alert("EmailJS SDK not loaded. Please check your connection.");
        setIsSubmitting(false);
        return;
    }

    emailjs.init(EMAILJS_PUBLIC_KEY);

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, e.currentTarget)
      .then(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormState({ name: '', email: '', message: '', projectType: 'Web Development' });
        setTimeout(() => setIsSuccess(false), 5000);
      }, (error: any) => {
        console.error('EmailJS Error:', error);
        setIsSubmitting(false);
        alert('Transmission Error. Check logs or verify API keys.');
      });
  };

  const socials = [
    { icon: <Linkedin />, href: "https://www.linkedin.com/in/faiqkhan123/" },
    { icon: <Twitter />, href: "https://x.com/FaiqKhan1272064" },
    { icon: <Facebook />, href: "https://www.facebook.com/profile.php?id=100053625587243" },
    { icon: <Instagram />, href: "https://www.instagram.com/fai_here_155/" },
    { icon: <MessageSquare />, href: "https://discord.com/channels/@me" }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-600/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">
          
          <div className="w-full lg:w-5/12 space-y-12">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold rounded uppercase tracking-[0.3em]">Hiring Terminal</div>
              <h2 className="text-4xl md:text-6xl font-bold font-tech text-white leading-tight">
                Initiate <span className="text-cyan-400">Sync</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">Let's build the future together. Send your project details and I will reach out to start the consultation.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
               {[
                 { icon: <Clock className="w-5 h-5" />, title: "Quick Response", desc: "Under 24 hour sync delay" },
                 { icon: <Award className="w-5 h-5" />, title: "Quality Audit", desc: "Standard code reviews" },
                 { icon: <CheckCircle className="w-5 h-5" />, title: "Success Rate", desc: "100% Client satisfaction" }
               ].map((benefit, i) => (
                 <div key={i} className="flex items-center gap-5 p-5 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/20 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 shadow-inner">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm mb-0.5">{benefit.title}</h4>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">{benefit.desc}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="pt-8 border-t border-white/5">
              <p className="text-xs text-slate-500 uppercase tracking-[0.3em] mb-6 font-tech">Connect via Social Channels</p>
              <div className="flex flex-wrap gap-4">
                {socials.map((social, idx) => (
                  <a 
                    key={idx} 
                    href={social.href} 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 hover:scale-110 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-7/12">
            <div className="p-1 md:p-1.5 bg-gradient-to-br from-cyan-500/20 via-white/5 to-transparent rounded-[32px]">
              <form id="contact-form" onSubmit={handleSubmit} className="p-8 md:p-12 rounded-[28px] bg-slate-900/90 border border-white/5 backdrop-blur-xl shadow-2xl space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-tech text-slate-500 uppercase tracking-[0.2em] ml-1">Identity</label>
                    <input 
                      required
                      name="user_name"
                      type="text" 
                      placeholder="Name / Organization"
                      className="w-full px-6 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all placeholder:text-slate-700"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-tech text-slate-500 uppercase tracking-[0.2em] ml-1">Channel</label>
                    <input 
                      required
                      name="user_email"
                      type="email" 
                      placeholder="Email address"
                      className="w-full px-6 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all placeholder:text-slate-700"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-tech text-slate-500 uppercase tracking-[0.2em] ml-1">Project Classification</label>
                  <select 
                    name="project_type"
                    className="w-full px-6 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all appearance-none cursor-pointer"
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                  >
                    <option value="Web Development">Full-Stack Web Dev</option>
                    <option value="AI Integration">AI Agent / LLM Integration</option>
                    <option value="SaaS Architecture">SaaS Architecture</option>
                    <option value="Automation">Process Automation</option>
                    <option value="Consultation">General Consultation</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-tech text-slate-500 uppercase tracking-[0.2em] ml-1">Mission Requirements</label>
                  <textarea 
                    required
                    name="user_message"
                    rows={4}
                    placeholder="Briefly describe your goals..."
                    className="w-full px-6 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all resize-none placeholder:text-slate-700"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`group relative w-full py-5 rounded-2xl font-bold font-tech tracking-widest uppercase overflow-hidden transition-all duration-500 ${isSubmitting ? 'bg-slate-800 text-slate-500' : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_10px_30px_rgba(8,145,178,0.3)]'}`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    {isSubmitting ? 'Syncing...' : 'Initiate Sync Protocol'}
                    {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>

                {isSuccess && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl text-center font-bold text-xs tracking-widest uppercase animate-in fade-in slide-in-from-bottom-2">
                    Mission Sync Successful. Awaiting Response.
                  </div>
                )}
              </form>
            </div>

            <div className="mt-8">
              <button 
                onClick={() => downloadResume()}
                className="w-full py-6 bg-slate-900/40 border border-cyan-500/10 hover:border-cyan-500/40 rounded-3xl flex items-center justify-center gap-4 group transition-all duration-500 hover:shadow-[0_0_40px_rgba(8,145,178,0.15)]"
              >
                <div className="p-2 bg-slate-800 rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                  <Download className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="text-left">
                  <p className="font-tech font-bold text-white text-sm tracking-widest uppercase">Download Resume</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">Complete Technical Dossier</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;