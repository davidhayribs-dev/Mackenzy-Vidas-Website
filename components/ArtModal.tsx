
import React from 'react';
import { ArtPiece } from '../types';
import { X } from 'lucide-react';
import { Language, translations } from '../translations';

interface ArtModalProps {
    selectedArt: ArtPiece | null;
    onClose: () => void;
    language: Language;
}

const ArtModal: React.FC<ArtModalProps> = ({ selectedArt, onClose, language }) => {
    if (!selectedArt) return null;

    const t = translations[language].gallery;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white p-4 md:p-12 animate-fade-in">
            <button
                onClick={onClose}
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
                        <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-mono">
                            {language === 'en' ? 'Category' : 'Catégorie'}: {selectedArt.category}
                        </span>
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
    );
};

export default ArtModal;
