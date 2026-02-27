
import React, { useState } from 'react';
import { ArtPiece } from '../types';
import { Maximize2, ArrowRight } from 'lucide-react';
import { Language, translations } from '../translations';
import { artworks } from '../data/artworks';
import ScrollReveal from './ScrollReveal';
import StaggeredText from './StaggeredText';
import ArtModal from './ArtModal';
import { Link } from 'react-router-dom';

const ArtSection: React.FC<{
  title: string,
  description: string,
  items: ArtPiece[],
  viewCollectionText: string,
  collectionLink: string,
  onSelect: (art: ArtPiece) => void
}> = ({ title, description, items, viewCollectionText, collectionLink, onSelect }) => (
  <div className="mb-20 md:mb-40">
    <ScrollReveal animation="animate-slide-up">
      <div className="flex flex-col md:flex-row justify-between items-baseline gap-8 mb-8 md:mb-16 border-b border-black/5 pb-8">
        <div className="max-w-xl">
          <h3 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter mb-4">{title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed font-light italic">{description}</p>
        </div>
        <Link to={collectionLink} className="group inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:gap-6 transition-all">
          {viewCollectionText} <ArrowRight size={14} />
        </Link>
      </div>
    </ScrollReveal>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
      {items.slice(0, 6).map((art, index) => (
        <ScrollReveal key={art.id} animation="animate-fade-in" delay={`${index * 0.1}s`}>
          <div
            className="group cursor-crosshair"
            onClick={() => onSelect(art)}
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
);

export interface GalleryProps {
  language?: Language;
  indexText?: string;
  title?: string;
}

const Gallery: React.FC<GalleryProps> = ({
  language = 'en',
  indexText,
  title
}) => {
  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
  const t = translations[language]?.gallery || translations['en'].gallery;

  const getArtworks = (cat: ArtPiece['category']) => artworks.filter(a => a.category === cat);

  return (
    <section className="py-16 md:py-32 px-6 md:px-12 bg-white text-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 md:mb-32">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-mono mb-4 block">{indexText || t.index}</span>
          <h2 className="text-6xl md:text-9xl font-serif tracking-tighter mb-12">
            <StaggeredText text={title || t.title} staggerDelay={0.05} />
          </h2>
        </div>

        <ArtSection
          title={(t.illustration as any).name} // Cast because strict types might complain if interfaces aren't perfectly aligned yet
          description={(t.illustration as any).desc}
          items={getArtworks('illustration')}
          viewCollectionText={t.viewCollection}
          collectionLink="/illustrations"
          onSelect={setSelectedArt}
        />

        {/* <ArtSection
          title={(t.painting as any).name}
          description={(t.painting as any).desc}
          items={getArtworks('painting')}
          viewCollectionText={t.viewCollection}
          collectionLink="/paintings"
          onSelect={setSelectedArt}
        /> */}

        <ArtSection
          title={(t.mural as any).name}
          description={(t.mural as any).desc}
          items={getArtworks('mural')}
          viewCollectionText={t.viewCollection}
          collectionLink="/murals"
          onSelect={setSelectedArt}
        />
      </div>

      <ArtModal
        selectedArt={selectedArt}
        onClose={() => setSelectedArt(null)}
        language={language}
      />
    </section>
  );
};

export default Gallery;
