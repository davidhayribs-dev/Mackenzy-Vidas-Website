
import React, { useState, useEffect } from 'react';
import { Section } from '../types';
import { Menu, X, Globe } from 'lucide-react';
import { Language, translations } from '../translations';

interface NavbarProps {
  currentSection: Section;
  onNavigate: (section: Section) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate, language, setLanguage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: Section.HOME, label: t.home },
    { id: Section.ABOUT, label: t.artist },
    { id: Section.GALLERY, label: t.artworks },
    { id: Section.ARCHIVE, label: t.exhibitions },
    { id: Section.STORE, label: t.artifacts },
    { id: Section.ORACLE, label: t.oracle },
    { id: Section.CONTACT, label: t.contact },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-void-black/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate(Section.HOME)}
            className={`text-2xl font-serif font-bold tracking-tighter hover:opacity-80 transition-opacity ${
              currentSection === Section.STORE && !isScrolled ? 'text-black md:text-white' : 'text-white' 
            }`}
          >
            MACKENZY VIDA
          </button>
        </div>

        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex space-x-8">
            {navItems.slice(1).map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-[9px] tracking-[0.3em] uppercase transition-all duration-300 relative group ${
                  currentSection === item.id 
                    ? (item.id === Section.STORE && !isScrolled ? 'text-black font-bold' : 'text-white font-bold') 
                    : (currentSection === Section.STORE && !isScrolled ? 'text-gray-500 hover:text-black' : 'text-gray-400 hover:text-white')
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-2 left-0 w-full h-[1px] transform origin-left transition-transform duration-500 ${
                   currentSection === Section.STORE && !isScrolled ? 'bg-black' : 'bg-white'
                } ${
                  currentSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </button>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-white/10 mx-4"></div>

          <div className="flex items-center gap-3">
            <Globe size={14} className={currentSection === Section.STORE && !isScrolled ? 'text-black' : 'text-gray-500'} />
            <button 
              onClick={() => setLanguage('en')}
              className={`text-[9px] font-bold tracking-widest ${language === 'en' ? (currentSection === Section.STORE && !isScrolled ? 'text-black' : 'text-white') : 'text-gray-600'}`}
            >
              EN
            </button>
            <span className="text-gray-700 text-[8px]">/</span>
            <button 
              onClick={() => setLanguage('fr')}
              className={`text-[9px] font-bold tracking-widest ${language === 'fr' ? (currentSection === Section.STORE && !isScrolled ? 'text-black' : 'text-white') : 'text-gray-600'}`}
            >
              FR
            </button>
          </div>
        </div>

        <button
          className={`lg:hidden ${currentSection === Section.STORE && !isScrolled ? 'text-black' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} className="text-white z-50 relative" /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-0 left-0 h-screen w-full bg-void-black flex flex-col items-center justify-center space-y-8 animate-fade-in z-40">
           {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`text-xl tracking-[0.2em] uppercase font-serif ${
                currentSection === item.id ? 'text-white italic underline underline-offset-8' : 'text-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="flex gap-6 mt-8 pt-8 border-t border-white/5">
            <button onClick={() => { setLanguage('en'); setIsMobileMenuOpen(false); }} className={`text-sm ${language === 'en' ? 'text-white underline' : 'text-gray-600'}`}>English</button>
            <button onClick={() => { setLanguage('fr'); setIsMobileMenuOpen(false); }} className={`text-sm ${language === 'fr' ? 'text-white underline' : 'text-gray-600'}`}>Français</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
