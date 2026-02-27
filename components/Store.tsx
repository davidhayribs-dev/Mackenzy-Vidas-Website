import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Language, translations } from '../translations';
import ScrollReveal from './ScrollReveal';

export interface StoreProps {
  language?: Language;
  title?: string;
  subtitle?: string;
  comingSoonText?: string;
  buildingText?: string;
}

const Store: React.FC<StoreProps> = ({
  language = 'en',
  title,
  subtitle,
  comingSoonText,
  buildingText
}) => {
  const t = translations[language]?.store || translations['en'].store;

  return (
    <section className="py-16 md:py-32 px-6 bg-white text-black relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal animation="animate-fade-in" duration="0.5s">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-10 md:mb-20 gap-8">
            <div>
              <h2 className="text-4xl md:text-8xl font-serif font-bold tracking-tighter mb-4">{title || t.title}</h2>
              <p className="text-gray-500 text-sm uppercase tracking-[0.3em]">{subtitle || t.subtitle}</p>
            </div>

            <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 pt-6 md:pt-0 border-black/10">
              <div className="relative group cursor-pointer ml-auto md:ml-0 opacity-50">
                <ShoppingBag size={24} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex flex-col items-center justify-center py-20 md:py-40 border-t border-b border-black/5">
          <h3 className="text-4xl md:text-6xl font-serif italic mb-6 text-gray-300">{comingSoonText || t.comingSoon}</h3>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">{buildingText || "Building Shopping System..."}</p>
        </div>

      </div>
    </section>
  );
};

export default Store;
