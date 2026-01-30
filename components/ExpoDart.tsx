
import React, { useState } from 'react';
import { Language, translations } from '../translations';
import LogoMarquee, { Sponsor } from './LogoMarquee';
import ScrollReveal from './ScrollReveal';
import { X } from 'lucide-react';

interface ExpoDartProps {
    language: Language;
}

const customSponsors: Sponsor[] = [
    { id: '2', name: 'ACFR', logo: 'acfr-logo.png', url: 'https://acfr.ca/fr/accueil/' },
    { id: '11', name: 'La Cité', logo: 'la-cite-uregina.png', url: 'https://lacite.uregina.ca/en' },
    { id: '5', name: 'CCF', logo: 'logo-08.png', url: 'https://conseilculturelfransaskois.ca/murales-communautaires/' },
];

// List of gallery images manually curated from the directory
const galleryImages = [
    '/images/expo-dart/Mackenzy Vida - Artist with works.webp',
    '/images/expo-dart/Julien et Mackenzy.webp',
    '/images/expo-dart/Émily Beaupré-Walsh - Artist with works.webp',
    '/images/expo-dart/Julien Hamon-Fafard - Peut Être Que Goliath N’Est Pas Si Grand Maybe Goliath Ain’t That Big Céramique, Glaçure, Peinture Acrylique, 2025.webp',
    '/images/expo-dart/Julien Hamon-Fafard - Peut Être Que Goliath N’Est Pas Si Grand Maybe Goliath Ain’t That Big Céramique, Glaçure, Peinture Acrylique, 2025 (2).webp',
    '/images/expo-dart/Julien Hamon-Fafard - Peut Être Que Goliath N’Est Pas Si Grand Maybe Goliath Ain’t That Big Céramique, Glaçure, Peinture Acrylique, 2025 (3).webp',
    '/images/expo-dart/Julien Hamon-Fafard - Pour MelFor Mel Céramique, Glaçure, Peinture Acrylique, 2025.webp',
    '/images/expo-dart/Julien Hamon-Fafard.webp',
    '/images/expo-dart/Émily Beaupré-Walsh.webp',
];

const ExpoDart: React.FC<ExpoDartProps> = ({ language }) => {
    const t = translations[language].expo;
    const [selectedArtist, setSelectedArtist] = useState<number | null>(null);
    const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

    const artistImages = [
        '/images/expo-dart/443219_28897.webp',
        '/images/expo-dart/Julien Hamon-Fafard image.webp',
        '/images/expo-dart/Emily.webp'
    ];

    const currentArtist = selectedArtist !== null ? t.artists[selectedArtist] : null;

    return (
        <div className="bg-void-black text-white min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <img
                    src="/images/Whisk_2a3421cb3b50389b9df46fa286656e66dr.png"
                    alt="Expo Hero"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
                    <ScrollReveal animation="animate-slide-up">
                        <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tighter mb-8 leading-tight">
                            {t.title}
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide max-w-2xl mx-auto">
                            {t.subtitle}
                        </p>
                    </ScrollReveal>
                </div>
            </div>

            {/* Static Sponsors Section */}
            <div className="bg-void-black py-16 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        {customSponsors.map((sponsor) => (
                            <a
                                key={sponsor.id}
                                href={sponsor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative block"
                            >
                                <img
                                    src={`/images/logos/${sponsor.logo}`}
                                    alt={sponsor.name}
                                    className="h-16 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                                    loading="lazy"
                                />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Gallery Section */}
            <div className="max-w-[1600px] mx-auto px-6 py-24">
                <div className="mb-20 pt-12 border-t border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-mono mb-6 block">{t.galleryLabel}</span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter">{t.installationView}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {galleryImages.map((src, index) => (
                        <ScrollReveal key={index} animation="animate-slide-up" delay={`${index * 0.1}s`}>
                            <div
                                className="relative group overflow-hidden aspect-[4/5] bg-white/5 cursor-pointer"
                                onClick={() => setSelectedGalleryImage(src)}
                            >
                                <img
                                    src={src}
                                    alt={`Expo Artwork ${index + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 p-2 rounded-full">
                                        <div className="w-8 h-8 flex items-center justify-center">🔍</div>
                                    </span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>

            {/* Artist Statement Section */}
            <div className="bg-white text-black py-24 px-6 border-b border-gray-100">
                <div className="max-w-[1400px] mx-auto">
                    <ScrollReveal animation="animate-slide-up">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-6">
                                <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter mb-8">{t.wordHeader}</h2>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    {t.wordText1}
                                </p>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    {t.wordText2}
                                </p>
                            </div>
                            <div className="relative aspect-square lg:aspect-[4/5] bg-gray-100 overflow-hidden">
                                <img
                                    src="/images/Whisk_2a3421cb3b50389b9df46fa286656e66dr.png"
                                    alt="Artist Statement"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>

            {/* The Artists Section */}
            <div className="bg-void-black text-white py-24 px-6 pb-48">
                <div className="max-w-[1400px] mx-auto">
                    <ScrollReveal animation="animate-slide-up">
                        <div className="mb-16 text-center">
                            <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter">{t.theArtists}</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {t.artists.map((artist, index) => (
                                <div
                                    key={index}
                                    className="group cursor-pointer"
                                    onClick={() => setSelectedArtist(index)}
                                >
                                    <div className="relative aspect-[3/4] overflow-hidden bg-white/5 mb-6">
                                        <img
                                            src={artistImages[index]}
                                            alt={artist.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                                            <span className="bg-white text-black px-6 py-3 uppercase text-xs tracking-widest font-bold">{t.readBio}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-center group-hover:text-amber-600 transition-colors">{artist.name}</h3>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>

            {/* Artist Modal */}
            {selectedArtist !== null && currentArtist && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedArtist(null)}></div>
                    <div className="bg-white text-black max-w-2xl w-full relative z-10 p-8 md:p-12 shadow-2xl animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => setSelectedArtist(null)}
                            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                            <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-full overflow-hidden">
                                <img
                                    src={artistImages[selectedArtist]}
                                    alt={currentArtist.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="text-3xl font-serif font-bold mb-2">{currentArtist.name}</h3>
                                <div className="h-1 w-20 bg-amber-500"></div>
                            </div>
                        </div>

                        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                            <p>{currentArtist.bio}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Gallery Lightbox Modal */}
            {selectedGalleryImage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedGalleryImage(null)}>
                    <div className="absolute inset-0 bg-black/95 backdrop-blur-sm"></div>
                    <button
                        onClick={() => setSelectedGalleryImage(null)}
                        className="absolute top-4 right-4 text-white hover:text-gray-300 z-50"
                    >
                        <X size={48} />
                    </button>
                    <div className="relative z-10 max-w-7xl max-h-[90vh] w-full flex items-center justify-center p-4">
                        <img
                            src={selectedGalleryImage}
                            alt="Gallery Full View"
                            className="max-w-full max-h-[85vh] object-contain shadow-2xl animate-in fade-in zoom-in duration-300"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExpoDart;
