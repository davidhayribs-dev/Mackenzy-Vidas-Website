
import React, { useState } from 'react';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Language, translations } from '../translations';
import ScrollReveal from './ScrollReveal';

interface ContactFormProps {
    language: Language;
}

const ContactForm: React.FC<ContactFormProps> = ({ language }) => {
    const t = translations[language].contactForm;
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            await addDoc(collection(db, 'contacts'), {
                ...formData,
                createdAt: serverTimestamp()
            });
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 3000);
        } catch (error) {
            console.error('Error adding document: ', error);
            setStatus('error');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="py-16 md:py-32 bg-void-black text-white border-t border-white/5">
            <div className="max-w-2xl mx-auto px-6">
                <ScrollReveal animation="animate-slide-up">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter mb-4">{t.title}</h2>
                        <p className="text-gray-400 max-w-lg mx-auto leading-relaxed">{t.subtitle}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder={t.name}
                                required
                                className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors placeholder-gray-600 text-lg"
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder={t.email}
                                required
                                className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors placeholder-gray-600 text-lg"
                            />
                        </div>
                        <div>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder={t.message}
                                required
                                rows={4}
                                className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors placeholder-gray-600 text-lg resize-none"
                            />
                        </div>

                        <div className="flex justify-center pt-8">
                            <button
                                type="submit"
                                disabled={status === 'submitting' || status === 'success'}
                                className={`
                                    relative px-12 py-4 uppercase tracking-[0.2em] font-bold text-xs border border-white
                                    transition-all duration-300 flex items-center gap-3
                                    ${status === 'success' ? 'bg-green-900 border-green-900 text-white' : ''}
                                    ${status === 'error' ? 'bg-red-900 border-red-900 text-white' : ''}
                                    ${status === 'idle' ? 'hover:bg-white hover:text-black' : ''}
                                `}
                            >
                                {status === 'idle' && (
                                    <>
                                        {t.submit} <Send size={14} />
                                    </>
                                )}
                                {status === 'submitting' && t.sending}
                                {status === 'success' && (
                                    <>
                                        {t.success} <CheckCircle size={14} />
                                    </>
                                )}
                                {status === 'error' && (
                                    <>
                                        {t.error} <AlertCircle size={14} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </ScrollReveal>
            </div>
        </div>
    );
};

export default ContactForm;
