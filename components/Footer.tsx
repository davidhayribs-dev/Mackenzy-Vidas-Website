
import React from 'react';
import { Instagram, Youtube } from 'lucide-react';
import { Language, translations } from '../translations';
import ScrollReveal from './ScrollReveal';
import FeedbackList from './Feedback/FeedbackList';

interface FooterProps {
    language: Language;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
    const t = translations[language].contact;

    return (
        <footer className="bg-black text-white py-24 border-t border-white/10">
            <ScrollReveal animation="animate-fade-in">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-serif font-bold mb-4">MACKENZY</h2>
                        <p className="text-gray-500 text-sm">
                            &copy; {new Date().getFullYear()} Mackenzy Art. <br />
                            {t.rights}
                        </p>
                    </div>
                    <div className="flex gap-8">
                        <a href="https://www.instagram.com/mvidaaa/" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            <div className="p-3 border border-white/10 rounded-full group-hover:border-white transition-colors"><Instagram size={20} /></div>
                        </a>
                        <a href="https://www.youtube.com/@mvidaaa_art" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            <div className="p-3 border border-white/10 rounded-full group-hover:border-white transition-colors"><Youtube size={20} /></div>
                        </a>
                    </div>
                </div>
            </ScrollReveal>
            <FeedbackList />
        </footer>
    );
};

export default Footer;
