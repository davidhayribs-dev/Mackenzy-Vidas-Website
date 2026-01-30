
import React, { useState, useEffect } from 'react';
import { ArtPiece } from '../types';
import { artworks } from '../data/artworks';
import { Language, translations } from '../translations';
import ArtModal from './ArtModal';
import ScrollReveal from './ScrollReveal';
import { Maximize2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CollectionPageProps {
    category: ArtPiece['category'];
    language: Language;
}

const CollectionPage: React.FC<CollectionPageProps> = ({ category, language }) => {
    const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
    const filteredArtworks = artworks.filter(a => a.category === category);
    const t = translations[language].gallery;

    // Get translations for the header based on category
    const categoryInfo = t[category as keyof typeof t];
    // Cast is safe because we ensured keys match in translations.ts (mural, painting, illustration)
    // Wait, t comes from translations[language].gallery.
    // keys are illustration, painting, mural, printmaking.
    // category is illustration | painting | mural.

    // We need to type check this or suppress error if TS complains, but it should be fine if types match.
    // Actually, 'category' in types.ts includes 'printmaking', so we should be careful.
    // But we are passing specific categories from App.tsx.

    // Hero image (take the first one)
    const heroArt = filteredArtworks[0];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white text-black pt-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12">
                <Link to="/" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gray-400 hover:text-black mb-8 md:mb-12 transition-colors">
                    <ArrowLeft size={16} /> {language === 'en' ? 'Back to Gallery' : 'Retour à la galerie'}
                </Link>

                <div className="mb-12 md:mb-24">
                    <ScrollReveal animation="animate-slide-up">
                        <h1 className="text-6xl md:text-9xl font-serif tracking-tighter mb-6 md:mb-8">
                            {(categoryInfo as any)?.name || category}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl font-light italic">
                            {(categoryInfo as any)?.desc}
                        </p>
                    </ScrollReveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {filteredArtworks.map((art, index) => (
                        <ScrollReveal key={art.id} animation="animate-fade-in" delay={`${index * 0.1}s`}>
                            <div
                                className="group cursor-crosshair"
                                onClick={() => setSelectedArt(art)}
                            >
                                <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden mb-6">
                                    <img
                                        src={art.imageUrl}
                                        alt={art.title}
                                        className="w-full h-full object-cover transition-all duration-[1s]"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Maximize2 className="text-white" size={24} strokeWidth={1} />
                                    </div>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-serif text-xl">{art.title}</h4>
                                    <span className="text-[10px] font-mono text-gray-400">{art.year}</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>

            <ArtModal
                selectedArt={selectedArt}
                onClose={() => setSelectedArt(null)}
                language={language}
            />
        </div>
    );
};

export default CollectionPage;
