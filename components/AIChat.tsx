
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Bot, Send, X, MessageCircle } from 'lucide-react';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Systems online. Faiq's AI interface is ready. How can I help?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `Faiq's AI assistant. Faiq is a Karachi-based Web Developer (BSIT student). 
          Tone: Futuristic, helpful. Refer users to the Contact form for hiring.`,
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "Neural sync error. Retry." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Transmission interrupted." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[60]">
      {isOpen ? (
        <div className="fixed sm:relative inset-4 sm:inset-auto sm:w-96 bg-slate-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className="p-4 sm:p-5 bg-gradient-to-r from-cyan-700 to-blue-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <Bot className="w-5 h-5 text-white" />
              <span className="text-white font-bold font-tech text-xs tracking-wider uppercase">FAIQ_V2_CORE</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white p-1 hover:bg-white/10 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/80 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] px-4 py-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-cyan-600 text-white shadow-lg' : 'bg-slate-800 text-slate-200 border border-white/5'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800/50 px-4 py-2 rounded-xl flex gap-1">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/5 bg-slate-900/50 backdrop-blur-sm shrink-0">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Query system..."
                className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="p-3 bg-cyan-600 rounded-xl text-white hover:bg-cyan-500 transition-all active:scale-90"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-cyan-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        >
          <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping group-hover:hidden"></div>
          <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" />
        </button>
      )}
    </div>
  );
};

export default AIChat;
