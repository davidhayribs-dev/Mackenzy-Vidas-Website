
import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, RefreshCcw, Terminal } from 'lucide-react';
import { generateOracleResponse } from '../services/geminiService';
import { OracleMessage } from '../types';
import { Language, translations } from '../translations';

interface OracleProps {
  language: Language;
}

const Oracle: React.FC<OracleProps> = ({ language }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const t = translations[language].oracle;

  const [messages, setMessages] = useState<OracleMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: t.init,
      timestamp: new Date()
    }
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: OracleMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      // Pass the language preference to the service
      const responseText = await generateOracleResponse(userMsg.text, history, language);
      
      const aiMsg: OracleMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ id: 'reset-' + Date.now(), role: 'model', text: language === 'en' ? "Neural buffer cleared." : "Tampon neural effacé.", timestamp: new Date() }]);
  };

  return (
    <section className="py-32 px-4 bg-void-black relative">
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 text-gray-500 mb-4">
              <Terminal size={14} />
              <span className="text-[10px] uppercase tracking-[0.4em] font-mono">{t.version}</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-white tracking-tighter">{t.title}</h2>
          </div>
          <p className="text-gray-500 max-w-xs text-sm leading-relaxed border-l border-white/10 pl-6 italic">{t.desc}</p>
        </div>

        <div className="bg-charcoal/30 border border-white/5 backdrop-blur-xl h-[600px] flex flex-col overflow-hidden shadow-2xl">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 md:p-12 space-y-10 scrollbar-hide">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}>
                <div className={`max-w-[85%] p-6 transition-all duration-500 ${msg.role === 'user' ? 'bg-white text-black text-sm' : 'text-gray-200 border-l border-white/20 font-serif italic text-lg'}`}>{msg.text}</div>
                <div className={`mt-3 flex items-center gap-2 text-[8px] uppercase tracking-[0.3em] ${msg.role === 'user' ? 'text-gray-500' : 'text-white/30'}`}>
                  {msg.role === 'user' ? t.input : t.refraction}
                  <span className="w-4 h-[1px] bg-current opacity-20"></span>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start animate-pulse">
                 <div className="bg-white/5 border border-white/10 p-5 flex items-center gap-4">
                    <Loader2 size={14} className="animate-spin text-white/50" />
                    <span className="text-[10px] text-gray-500 font-mono tracking-[0.2em] uppercase">{t.synthesizing}</span>
                 </div>
              </div>
            )}
          </div>
          <div className="p-8 border-t border-white/5 bg-black/60">
            <form onSubmit={handleSubmit} className="flex gap-6 items-end">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} className="flex-1 bg-transparent border-b border-white/10 text-white py-4 outline-none font-serif text-lg" disabled={isLoading} />
              <div className="flex gap-2">
                <button type="button" onClick={clearChat} className="p-4 text-gray-600 hover:text-white transition-colors"><RefreshCcw size={18} /></button>
                <button type="submit" disabled={isLoading || !input.trim()} className="p-4 bg-white text-black hover:bg-gray-200"><Send size={18} /></button>
              </div>
            </form>
            <p className="mt-4 text-[9px] text-gray-600 uppercase tracking-widest font-mono">{t.power}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Oracle;
