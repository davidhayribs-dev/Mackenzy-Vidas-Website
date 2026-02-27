import React, { useEffect, useState } from 'react';
import { ExternalLink, User } from 'lucide-react';
import { Language, translations } from '../translations';
import ScrollReveal from './ScrollReveal';
import StaggeredText from './StaggeredText';
import LogoMarquee from './LogoMarquee';

export interface AboutProps {
  language?: Language;
  manifesto?: string;
  bio1?: string;
  quote?: string;
  bio2?: string;
  portraitImage?: string;
}

const About: React.FC<AboutProps> = ({
  language = 'en',
  manifesto,
  bio1,
  quote,
  bio2,
  portraitImage = "https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/MVida%20headshot.jpg?alt=media&token=9abca39f-ee77-4f90-8a15-b4d3c5b2781b"
}) => {
  const t = translations[language]?.about || translations['en'].about;
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-16 md:py-32 px-6 bg-void-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">

          <div className="lg:col-span-7 space-y-12">
            <ScrollReveal animation="animate-slide-up" duration="1s">
              <div>
                <span className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-mono mb-4 block">{manifesto || t.manifesto}</span>
                <h2 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter leading-none mb-8">
                  <StaggeredText text="Mackenzy" /> <br />
                  <StaggeredText text="Vida" initialDelay={0.3} />
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in" delay="0.3s">
              <div className="space-y-8 text-lg md:text-xl font-light leading-relaxed text-gray-300">
                <p>{bio1 || t.bio1}</p>
                <p className="italic font-serif text-white border-l border-white/20 pl-8">
                  "{quote || t.quote}"
                </p>
                <p>{bio2 || t.bio2}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="animate-slide-up" delay="0.5s">
              <div className="flex flex-wrap gap-8 pt-8">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold">
                  <User size={18} className="text-gray-500" />
                  <span>{t.memberships.printmakers}</span>
                </div>
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold">
                  <User size={18} className="text-gray-500" />
                  <span>{t.memberships.queer}</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 relative">
            <ScrollReveal animation="animate-fade-in" delay="0.2s">
              {/* Parallax Container: Portrait moves slightly with scroll */}
              <div
                className="aspect-[3/4] bg-gray-900 overflow-hidden border border-white/5 relative group"
                style={{ transform: `translateY(${scrollY * 0.05}px)` }} // Subtle parallax
              >
                {/* Main portrait image in full color */}
                <img
                  src={portraitImage}
                  alt="Mackenzy Vida Portrait"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[2s]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black/60 via-transparent to-transparent opacity-60"></div>

                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-sm uppercase tracking-widest text-white drop-shadow-lg font-bold">Treaty 4 Regina, SK</p>
                </div>

                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="w-12 h-12 border-t border-r border-white/20"></div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="animate-slide-up" delay="0.6s">
              <div className="mt-12 p-8 border border-white/10 bg-white/5 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] -mr-16 -mt-16 rounded-full blur-3xl"></div>
                <h4 className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-6 font-bold">{t.recognition}</h4>
                <ul className="space-y-6 relative z-10">
                  <li className="flex justify-between items-start gap-4">
                    <span className="text-xs text-gray-400">2025</span>
                    <span className="text-xs text-right leading-relaxed uppercase tracking-wider">{t.certificate}</span>
                  </li>
                  <li className="flex justify-between items-start gap-4">
                    <span className="text-xs text-gray-400">2024</span>
                    <span className="text-xs text-right leading-relaxed uppercase tracking-wider">{t.residency}</span>
                  </li>
                  <li className="flex justify-between items-start gap-4">
                    <span className="text-xs text-gray-400">{language === 'en' ? 'Support' : 'Soutien'}</span>
                    <span className="text-xs text-right leading-relaxed uppercase tracking-wider">{t.support.replace(/Support: |Soutien : /g, '')}</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Sponsor Logos */}
        <div className="mt-32 mb-16">
          <LogoMarquee />
        </div>

        {/* New Three Image Grid Section */}
        <div className="space-y-8">
          <ScrollReveal animation="animate-fade-in">
            <div className="flex items-center gap-4">
              <span className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-mono">{language === 'en' ? 'Workshops' : 'Ateliers'}</span>
              <div className="h-[1px] flex-1 bg-white/10"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((idx) => (
              <ScrollReveal key={idx} animation="animate-slide-up" delay={`${0.2 * (idx + 1)}s`}>
                <div className="aspect-square bg-gray-900 overflow-hidden group border border-white/5">
                  <img
                    src={[
                      "https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Workshop%20photo%201.jpg?alt=media&token=41c516c4-8969-463f-9b68-1ba13c299d7b",
                      "https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Workshop%20photo%202.jpg?alt=media&token=e5dc9d85-6bb1-4536-8155-3556eb1c9e65",
                      "https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Workshop%20photo%203.jpg?alt=media&token=73223926-3839-4d10-94ee-1cbc3d9e7698"
                    ][idx]}
                    alt={["Ink Process", "Colorful Paint Texture", "Mural Progress"][idx]}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

