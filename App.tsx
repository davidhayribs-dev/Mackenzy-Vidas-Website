
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import ExhibitionLog from './components/ExhibitionLog';
import Store from './components/Store';
import Oracle from './components/Oracle';
import Contact from './components/Contact';
import { Section } from './types';
import { Language, translations } from './translations';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  const scrollToSection = (section: Section) => {
    setCurrentSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.values(Section);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= window.innerHeight / 2) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-void-black min-h-screen text-white font-sans selection:bg-black selection:text-white">
      <Navbar 
        currentSection={currentSection} 
        onNavigate={scrollToSection} 
        language={language} 
        setLanguage={setLanguage}
      />
      
      <main>
        <div id={Section.HOME}>
          <Hero onExplore={() => scrollToSection(Section.ABOUT)} language={language} />
        </div>

        <div id={Section.ABOUT}>
          <About language={language} />
        </div>
        
        <div id={Section.GALLERY}>
          <Gallery language={language} />
        </div>
        
        <div id={Section.ARCHIVE}>
          <ExhibitionLog language={language} />
        </div>

        <div id={Section.STORE}>
          <Store language={language} />
        </div>
        
        <div id={Section.ORACLE}>
          <Oracle language={language} />
        </div>
        
        <div id={Section.CONTACT}>
          <Contact language={language} />
        </div>
      </main>
    </div>
  );
};

export default App;
