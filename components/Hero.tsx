import React, { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Language, translations } from '../translations';

interface HeroProps {
  onExplore: () => void;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ onExplore, language }) => {
  const t = translations[language].hero;
  const [showVisualArtist, setShowVisualArtist] = useState(false);
  const [startTypewriter, setStartTypewriter] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Scroll listener for Parallax
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);

    // Timers based on Video START
    // "Visual Artist": 1s after start
    const artistTimer = setTimeout(() => {
      setShowVisualArtist(true);
    }, 1000);

    // Subtitle: 1.5s after start
    const subtitleTimer = setTimeout(() => {
      setStartTypewriter(true);
    }, 1500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(artistTimer);
      clearTimeout(subtitleTimer);
    };
  }, []);

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  return (
    <div className="relative h-screen bg-void-black overflow-hidden flex flex-col items-center justify-center">

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
          onEnded={handleVideoEnd}
        >
          <source src="/hero-animation.mp4" type="video/mp4" />
        </video>
        {/* Local Overlay: 80% opacity as set by user */}
        <div className="absolute inset-0 bg-black/80 z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4 w-full max-w-7xl mx-auto">

        {/* Visual Artist - Smaller, appears 1s into video */}
        <div
          className={`transition-opacity duration-1000 ease-in-out ${showVisualArtist ? 'opacity-100' : 'opacity-0'}`}
          style={{ transform: `translate3d(0, ${scrollY * 0.0}px, 0)` }}
        >
          <h2 className="text-xs md:text-sm font-light text-white/80 uppercase tracking-[0.2em] mb-2 md:mb-4">
            {t.visualArtist || "Visual Artist"}
          </h2>
        </div>

        {/* MACKENZY VIDA - NO Parallax Effect as requested */}
        <h1
          className="text-[15vw] md:text-[12vw] leading-[0.8] font-bold text-white tracking-tighter mix-blend-overlay opacity-90 select-none"
        >
          MACKENZY
          <br />
          <span className="block text-[12vw] md:text-[10vw]">VIDA</span>
        </h1>

        {/* Typewriter Subtitle - Bigger than Visual Artist, starts 1.5s after video START */}
        <div
          className="mt-6 md:mt-8 h-8 md:h-12 overflow-hidden"
          style={{ transform: `translate3d(0, ${scrollY * -0.0}px, 0)` }}
        >
          {/* Subtitle text size increased */}
          <div className="text-2xl md:text-5xl">
            <Typewriter text={t.mackOfManyTrades || "Mack of Many Trades"} delay={0} shouldStart={startTypewriter} />
          </div>
        </div>

        {/* Explore Button - Fades in with subtitle */}
        <div
          className={`mt-12 md:mt-16 transition-opacity duration-1000 delay-500 ${startTypewriter ? 'opacity-100' : 'opacity-0'}`}
          style={{ transform: `translate3d(0, ${scrollY * -0.0}px, 0)` }}
        >
          <button
            onClick={onExplore}
            className="text-white/60 hover:text-white text-[10px] md:text-xs uppercase tracking-[0.3em] transition-colors flex flex-col items-center gap-2"
          >
            {t.cta}
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>

      </div>
    </div>
  );
};

// Simple Typewriter Component
const Typewriter: React.FC<{ text: string, delay: number, shouldStart?: boolean }> = ({ text = "", delay, shouldStart = true }) => {
  const [displayText, setDisplayText] = useState('');
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!shouldStart || hasStarted || !text) return;

    setHasStarted(true);
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayText(text.substring(0, i + 1));
        i++;
        if (i === text.length) clearInterval(interval);
      }, 100); // Speed of typing
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay, shouldStart, hasStarted]);

  return (
    <p className="font-light italic text-white/70 font-serif border-r-2 border-white/50 pr-1 animate-pulse inline-block">
      {displayText}
    </p>
  );
};

export default Hero;
