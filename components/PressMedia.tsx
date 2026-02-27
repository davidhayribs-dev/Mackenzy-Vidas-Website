
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language, translations } from '../translations';

interface PressMediaProps {
    language?: Language;
    title?: string;
}

const PressMedia: React.FC<PressMediaProps> = ({
    language = 'en',
    title
}) => {
    const t = translations[language]?.media || translations['en'].media;

    return (
        <section id="media" className="bg-void-black text-white">
            <div className="max-w-[1600px] mx-auto px-6 py-16 md:py-24">
                <div className="mb-10 md:mb-20 pt-12 border-t border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-mono mb-6 block">{t.section}</span>
                    <h2 className="text-4xl md:text-8xl font-serif font-bold tracking-tighter">{title || t.title}</h2>
                </div>

                <div className="space-y-0 divide-y divide-white/10 border-t border-b border-white/10">

                    {/* ROW 1: Text Left, YouTube Right */}
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="p-6 md:p-12 lg:p-24 border-r border-white/10 flex flex-col justify-center">
                            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8">{t.item1.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                {t.item1.desc}
                            </p>
                        </div>
                        <div className="relative min-h-[400px] lg:min-h-0 border-white/10 w-full h-full">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/bgB-yDS6iwI"
                                title="Mackenzy Vida Bio Video - LIVE Arts 2024/25"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>

                    {/* ROW 2: Image Left, Text Right */}
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="border-r border-white/10 relative min-h-[400px] lg:min-h-0 group overflow-hidden bg-white/5">
                            <a href="https://ici.radio-canada.ca/nouvelle/2054288/mackenzy-vida-dessin-anxiete-stylo" target="_blank" rel="noopener noreferrer" className="block w-full h-full absolute inset-0">
                                <img
                                    src="/images/Whisk_787a56e784078eb87bd405d9528e63b3dr.png"
                                    alt="Mackenzy Vida"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <span className="bg-white text-black px-6 py-3 uppercase text-xs tracking-widest font-bold flex items-center gap-2">{t.item2.cta} <ArrowUpRight size={14} /></span>
                                </div>
                            </a>
                        </div>
                        <div className="p-6 md:p-12 lg:p-24 flex flex-col justify-center">
                            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8">{t.item2.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-lg mb-6">
                                {t.item2.desc}
                            </p>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">{t.item2.credit}</p>
                        </div>
                    </div>

                    {/* ROW 3: Text Left, Image Right */}
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="p-6 md:p-12 lg:p-24 border-r border-white/10 flex flex-col justify-center">
                            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8">{t.item3.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                {t.item3.desc}
                            </p>
                        </div>
                        <div className="relative min-h-[400px] lg:min-h-0 group overflow-hidden bg-white/5">
                            <a href="https://ici.radio-canada.ca/info/videos/1-10568099/resolutions-artistes-fransaskois-en-2026-mackenzy-vida?liste=28-34803" target="_blank" rel="noopener noreferrer" className="block w-full h-full absolute inset-0">
                                <img
                                    src="/images/Whisk_65605361ecaaa3082a247ca3d81af347dr.png"
                                    alt="Resolutions 2026"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <span className="bg-white text-black px-6 py-3 uppercase text-xs tracking-widest font-bold flex items-center gap-2">{t.item3.cta} <ArrowUpRight size={14} /></span>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* ROW 4: YouTube Left, Text Right */}
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="relative min-h-[400px] lg:min-h-0 border-r border-white/10 w-full h-full">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/X3eur5K97cI"
                                title="Couleurs de la fransaskoisie  Zénon Park"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>
                        <div className="p-6 md:p-12 lg:p-24 flex flex-col justify-center">
                            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8">{t.item4.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                {t.item4.desc}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default PressMedia;
