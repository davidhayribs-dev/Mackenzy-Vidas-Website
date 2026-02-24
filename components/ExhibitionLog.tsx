
import React, { useState, useEffect } from 'react';
import { Exhibition } from '../types';
import { MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import { Language, translations } from '../translations';

const exhibitions: Exhibition[] = [
  {
    id: '1',
    title: "For the love of Printmaking // Pour l'amour de la Gravure",
    location: 'QEII Gallery, Regina, SK',
    date: '2027',
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'Overlap (with SK Printmakers)',
    location: 'Station Arts Centre, Rosthern, SK',
    date: '2025',
    status: 'upcoming'
  },
  {
    id: '3',
    title: "Soirée d’Art: Exposition d'art émergent fransaskois",
    location: 'La Cité, Regina, SK',
    date: '2025',
    status: 'upcoming'
  },
  {
    id: '4',
    title: 'Echoes from the Land',
    location: 'Dunlop Art Gallery, Regina, SK',
    date: '2024',
    status: 'current'
  },
  {
    id: '5',
    title: 'STUFF of Printmaking',
    location: 'Art Gallery of Regina, SK',
    date: '2024',
    status: 'past'
  },
  {
    id: '6',
    title: 'FROST Festival: Artist Talk & Exhibition',
    location: 'Regina, SK',
    date: '2023',
    status: 'past'
  },
  {
    id: '7',
    title: 'Flatgrafika: 2nd Printmaking Symposium',
    location: 'Saskatoon, SK',
    date: '2022',
    status: 'past'
  },
];

interface ExhibitionLogProps {
  language: Language;
}

import ScrollReveal from './ScrollReveal';
import InteractiveCV from './InteractiveCV';

const ExhibitionLog: React.FC<ExhibitionLogProps> = ({ language }) => {
  const t = translations[language].exhibitions;
  const studioImages = [
    '/images/221769_795031.webp',
    '/images/398134_108814.webp',
    '/images/593610_380210.webp'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % studioImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 md:py-32 px-6 bg-void-black text-white border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-start">

          <div className="sticky top-32">
            <ScrollReveal animation="animate-slide-up">
              <div>
                <span className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-mono mb-6 block">{t.history}</span>
                <h2 className="text-4xl md:text-8xl font-serif font-bold tracking-tighter mb-8">{t.title}</h2>
                <p className="text-gray-400 max-w-sm text-sm leading-relaxed italic mb-12">
                  {t.desc}
                </p>

                <div className="relative aspect-square overflow-hidden border border-white/10 group">
                  {studioImages.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt="Studio Detail"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                  ))}
                  <div className="absolute bottom-8 left-8">
                    <p className="text-[8px] uppercase tracking-[0.4em] font-mono text-white/50 mb-2">{t.internal}</p>
                    <p className="text-xs uppercase tracking-widest text-white">{t.archive}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="space-y-12 md:space-y-24 pt-12">
            {t.items.map((ex: any, index: number) => (
              <ScrollReveal key={ex.id} animation="animate-slide-up" delay={`${index * 0.1}s`}>
                <div className="group relative">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${ex.status === 'current' ? 'bg-green-500 animate-pulse' : ex.status === 'upcoming' ? 'bg-white' : 'bg-white/10'}`}></span>
                      <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500 font-mono">{t.status[ex.status]}</span>
                    </div>
                    <ArrowUpRight className="text-white/20 group-hover:text-white transition-colors" size={20} />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-serif tracking-tight group-hover:italic transition-all duration-500">{ex.title}</h3>
                    <div className="flex flex-wrap gap-8 text-[11px] uppercase tracking-[0.2em] text-gray-400 font-bold">
                      <div className="flex items-center gap-2">
                        <MapPin size={12} className="text-white/30" />
                        {ex.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={12} className="text-white/30" />
                        {ex.date}
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 h-[1px] w-full bg-white/5 group-hover:bg-white/20 transition-colors"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive CV Section - Hidden */}
      <div className="max-w-[1400px] mx-auto px-6 mt-32">
        {/* <ScrollReveal animation="animate-slide-up" delay="0.5s">
          <InteractiveCV />
        </ScrollReveal> */}
        <ScrollReveal animation="animate-slide-up" delay="0.5s">
          <div className="flex flex-col items-center justify-center text-center py-16 border border-white/10 bg-white/5">
            <h3 className="text-2xl font-serif tracking-tight mb-4">
              {language === 'en' ? 'CV Available Upon Request' : 'CV Disponible sur Demande'}
            </h3>
            <p className="text-sm text-gray-400 mb-8 max-w-md">
              {language === 'en'
                ? 'Please use the contact form to reach out and request a complete version of my Artist CV.'
                : "Veuillez utiliser le formulaire de contact pour nous contacter et demander une version complète de mon CV d'artiste."}
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-4 bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-gray-200 transition-colors"
            >
              {language === 'en' ? 'Contact Me' : 'Contactez-moi'}
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ExhibitionLog;
