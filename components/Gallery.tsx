
import React, { useState } from 'react';
import { ArtPiece } from '../types';
import { X, Maximize2, ArrowRight } from 'lucide-react';
import { Language, translations } from '../translations';

const artworks: ArtPiece[] = [
  { id: 'ill-1', title: 'Shaky Sketch 01', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Illustrations%2FArtesian%20drawing.jpg?alt=media&token=5f26730e-6322-4136-aa0a-fd53e95d2e96', year: '2024', medium: 'Pen on Paper', description: 'Leaning into expressive linework, her style is recognized through shaky sketches and playful drawings.', category: 'illustration' },
  { id: 'ill-2', title: 'Line Study v.2', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Illustrations%2FBabas.jpg?alt=media&token=17ce2c75-afd6-49e3-b4f6-ce19938f2dfc', year: '2023', medium: 'Digital Illustration', description: 'Exploration of form through minimal contact.', category: 'illustration' },
  { id: 'pt-1', title: 'Prairie Horizon', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Painting-Murals%2F04%20Community%20Bench%20Repaint.jpg?alt=media&token=be11fdf5-e842-4e89-b0e8-796299bd9cab', year: '2023', medium: 'Acrylic & Spray Paint', description: 'Transforming spaces from inside and out with whimsical large-scale compositions.', category: 'painting' },
  { id: 'pt-2', title: 'Regina Alleyway', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/Painting-Murals%2F3e%20Abstract%20mural%20(1).jpg?alt=media&token=f302fb06-18c9-4e67-89da-18d68de1e2d1', year: '2024', medium: 'Exterior Mural', description: 'Community engagement project for public space transformation.', category: 'painting' },
  { id: 'pr-1', title: 'Barcelona Proof', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/PrintMaking%2F04_Vida_Meow_Mix.jpg?alt=media&token=7364a36a-890f-40a8-9a54-a2731a6805b6', year: '2024', medium: 'Intaglio Engraving', description: 'Produced during the Barcelona Engraving Studio artist residency.', category: 'printmaking' },
  { id: 'pr-2', title: 'Sask Screen', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/mackenzy-vida-31d39.firebasestorage.app/o/PrintMaking%2FClickbait.jpg?alt=media&token=b7536dbb-0b64-4322-97ed-6132c2918f54', year: '2024', medium: 'Screen Print', description: 'Working primarily in screen printing, focusing on texture and layering.', category: 'printmaking' },
];

const ArtSection: React.FC<{ 
  title: string, 
  description: string, 
  items: ArtPiece[], 
  viewCollectionText: string,
  onSelect: (art: ArtPiece) => void 
}> = ({ title, description, items, viewCollectionText, onSelect }) => (
  <div className="mb-40">
    <div className="flex flex-col md:flex-row justify-between items-baseline gap-8 mb-16 border-b border-black/5 pb-8">
      <div className="max-w-xl">
        <h3 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter mb-4">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed font-light italic">{description}</p>
      </div>
      <button className="group inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:gap-6 transition-all">
        {viewCollectionText} <ArrowRight size={14} />
      </button>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {items.map((art) => (
        <div 
          key={art.id} 
          className="group cursor-crosshair"
          onClick={() => onSelect(art)}
        >
          <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden mb-6">
            <img 
              src={art.imageUrl} 
              alt={art.title} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s]"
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
      ))}
    </div>
  </div>
);

const Gallery: React.FC<{ language: Language }> = ({ language }) => {
  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
  const t = translations[language].gallery;

  const filter = (cat: ArtPiece['category']) => artworks.filter(a => a.category === cat);

  return (
    <section className="py-32 px-6 md:px-12 bg-white text-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-mono mb-4 block">{t.index}</span>
          <h2 className="text-6xl md:text-9xl font-serif tracking-tighter mb-12">{t.title}</h2>
        </div>

        <ArtSection 
          title={t.illustration.name} 
          description={t.illustration.desc} 
          items={filter('illustration')}
          viewCollectionText={t.viewCollection}
          onSelect={setSelectedArt}
        />

        <ArtSection 
          title={t.painting.name} 
          description={t.painting.desc} 
          items={filter('painting')}
          viewCollectionText={t.viewCollection}
          onSelect={setSelectedArt}
        />

        <ArtSection 
          title={t.printmaking.name} 
          description={t.printmaking.desc} 
          items={filter('printmaking')}
          viewCollectionText={t.viewCollection}
          onSelect={setSelectedArt}
        />
      </div>

      {selectedArt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white p-4 md:p-12 animate-fade-in">
          <button 
            onClick={() => setSelectedArt(null)}
            className="absolute top-10 right-10 text-black/40 hover:text-black transition-colors z-50"
          >
            <X size={40} strokeWidth={1} />
          </button>
          
          <div className="w-full h-full max-w-7xl flex flex-col lg:flex-row gap-16 items-center lg:items-stretch overflow-y-auto lg:overflow-visible">
            <div className="w-full lg:w-3/5 bg-gray-50 flex items-center justify-center">
              <img src={selectedArt.imageUrl} alt={selectedArt.title} className="w-full h-full object-contain max-h-[85vh] drop-shadow-2xl" />
            </div>
            
            <div className="w-full lg:w-2/5 flex flex-col justify-center space-y-12">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-mono">{language === 'en' ? 'Category' : 'Catégorie'}: {selectedArt.category}</span>
                <h3 className="text-6xl md:text-7xl font-serif text-black leading-none tracking-tighter">{selectedArt.title}</h3>
                <p className="text-xl text-gray-600 font-serif italic border-l-4 border-black/5 pl-6">{selectedArt.medium}, {selectedArt.year}</p>
              </div>
              
              <div className="space-y-8">
                <p className="text-gray-800 leading-relaxed text-lg font-light tracking-wide">
                  {selectedArt.description}
                </p>
                <div className="pt-8 border-t border-black/5">
                  <button className="px-10 py-4 bg-black text-white uppercase text-[10px] tracking-[0.3em] font-bold hover:bg-gray-900 transition-all">
                    {t.inquire}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
