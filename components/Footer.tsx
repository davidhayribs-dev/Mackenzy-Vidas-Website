
import React, { useState } from 'react';
import { Instagram, Twitter, Mail } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Language, translations } from '../translations';
import ScrollReveal from './ScrollReveal';
import FeedbackList from './Feedback/FeedbackList';

interface FooterProps {
    language: Language;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'permission-denied'>('idle');
    const t = translations[language].contact;

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setStatus('submitting');
        try {
            await addDoc(collection(db, "subscribers"), { email, joinedAt: new Date(), source: 'footer_form' });
            setStatus('success');
            setEmail('');
            setTimeout(() => setStatus('idle'), 3000);
        } catch (error: any) {
            setStatus(error.code === 'permission-denied' ? 'permission-denied' : 'error');
        }
    };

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
                        <a href="#" className="group flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            <div className="p-3 border border-white/10 rounded-full group-hover:border-white transition-colors"><Instagram size={20} /></div>
                        </a>
                        <a href="#" className="group flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            <div className="p-3 border border-white/10 rounded-full group-hover:border-white transition-colors"><Twitter size={20} /></div>
                        </a>
                        <a href="#" className="group flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            <div className="p-3 border border-white/10 rounded-full group-hover:border-white transition-colors"><Mail size={20} /></div>
                        </a>
                    </div>
                    <div className="w-full max-w-xs text-center md:text-left">
                        <h4 className="uppercase tracking-widest text-sm mb-4 text-gray-300">{t.join}</h4>
                        <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                            <div className="flex border-b border-white/30 pb-2 focus-within:border-white transition-colors">
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.email} className="bg-transparent flex-1 outline-none text-white text-sm font-mono" disabled={status === 'submitting' || status === 'success'} />
                                <button type="submit" disabled={status === 'submitting' || status === 'success'} className="text-xs font-bold uppercase disabled:opacity-50">{status === 'submitting' ? '...' : t.subscribe}</button>
                            </div>
                            {status === 'success' && <p className="text-xs text-green-500 mt-1">{t.welcome}</p>}
                        </form>
                    </div>
                </div>
            </ScrollReveal>
            <FeedbackList />
        </footer>
    );
};

export default Footer;
