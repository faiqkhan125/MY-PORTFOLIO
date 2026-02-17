import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, Download } from 'lucide-react';
import { downloadResume } from '../utils/resume';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // If clicking Hire Me or Contact, focus the first input
      if (href === '#contact') {
        const nameInput = document.querySelector('input[name="user_name"]') as HTMLInputElement;
        if (nameInput) {
          setTimeout(() => nameInput.focus(), 800);
        }
      }
    }
    setIsOpen(false);
  };

  const handleResumeDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    downloadResume();
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-950/90 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={(e) => scrollToSection(e, '#home')}>
            <Cpu className="w-8 h-8 text-cyan-400 group-hover:rotate-180 transition-transform duration-700" />
            <span className="text-2xl font-bold font-tech tracking-tighter glow-text">FAIQ</span>
          </div>

          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-slate-400 hover:text-cyan-400 transition-all duration-300 text-xs font-bold tracking-[0.2em] uppercase"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={handleResumeDownload}
              className="text-slate-400 hover:text-cyan-400 transition-all duration-300 text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-2"
            >
              Resume <Download className="w-3 h-3" />
            </button>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="relative px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_20px_rgba(8,145,178,0.4)] animate-pulse hover:animate-none"
            >
              Hire Me
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-slate-300 hover:text-cyan-400 z-50 relative">
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Futuristic Mobile Overlay */}
      <div className={`fixed inset-0 bg-slate-950 z-40 lg:hidden flex flex-col items-center justify-center transition-all duration-500 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="flex flex-col items-center space-y-8 relative z-10">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`text-3xl font-tech font-bold transition-all duration-300 hover:text-cyan-400 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={handleResumeDownload}
            className={`text-3xl font-tech font-bold transition-all duration-300 hover:text-cyan-400 flex items-center gap-3 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            style={{ transitionDelay: `${navLinks.length * 100}ms` }}
          >
            Resume <Download className="w-6 h-6" />
          </button>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className={`mt-8 px-10 py-4 bg-cyan-600 text-white font-bold rounded-2xl text-lg transition-all ${isOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
            style={{ transitionDelay: '500ms' }}
          >
            Initiate Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;