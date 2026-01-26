
import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Language, translations } from '../translations';

interface HeroProps {
  onExplore: () => void;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ onExplore, language }) => {
  const t = translations[language].hero;

  return (
    <section className="h-screen w-full flex flex-col justify-center items-center relative overflow-hidden bg-void-black">
      {/* Background Pulse Animation (Circles) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="absolute w-[600px] h-[600px] border border-white/10 rounded-full animate-pulse-slow opacity-0"></div>
        <div className="absolute w-[900px] h-[900px] border border-white/5 rounded-full animate-pulse-slow delay-1000 opacity-0"></div>
        <div className="absolute w-[1200px] h-[1200px] border border-white/[0.03] rounded-full animate-pulse-slow delay-[2000ms] opacity-0"></div>
        <div className="absolute w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] animate-pulse-slow delay-[3000ms] opacity-0"></div>
      </div>

      <div className="absolute inset-0 opacity-10 z-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      
      <div className="z-10 text-center px-4 animate-slide-up">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-8 h-[1px] bg-white/20"></span>
          <h2 className="text-[10px] md:text-xs tracking-[0.5em] text-gray-500 uppercase font-mono">{t.subtitle}</h2>
          <span className="w-8 h-[1px] bg-white/20"></span>
        </div>
        
        <h1 className="text-7xl md:text-[12rem] font-serif font-bold text-white mb-8 tracking-tighter leading-none select-none">
          MACKENZY
        </h1>
        
        <p className="max-w-lg mx-auto text-gray-400 text-sm md:text-base leading-relaxed mb-16 font-light italic">
          {t.description}
        </p>
        
        <button
          onClick={onExplore}
          className="group relative inline-flex items-center gap-6 px-12 py-5 bg-white text-black text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-gray-100 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
        >
          {t.cta}
          <span className="w-4 h-[1px] bg-black group-hover:w-8 transition-all"></span>
        </button>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10">
        <span className="text-[8px] uppercase tracking-[0.8em] text-gray-600 vertical-text mb-4">{t.discovery}</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent"></div>
      </div>

      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5 z-0"></div>
    </section>
  );
};

export default Hero;
