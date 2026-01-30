
import React, { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import { translations } from '../translations';
import LazyTikTok from './LazyTikTok';

const tikTokVideos = [
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6977943562554019077", id: "6977943562554019077" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6956834425460100358", id: "6956834425460100358" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/7030307354356829445", id: "7030307354356829445" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/7013759749984587013", id: "7013759749984587013" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6977943562554019077", id: "6977943562554019077-dup" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6947473688384032006", id: "6947473688384032006" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6953035048639663365", id: "6953035048639663365" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6947473944047799557", id: "6947473944047799557" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6944924822572961029", id: "6944924822572961029" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6940875454274391302", id: "6940875454274391302" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6925637398969847046", id: "6925637398969847046" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6912300000991104261", id: "6912300000991104261" },
    { cite: "https://www.tiktok.com/@mvidaaaa/video/6837653607328861446", id: "6837653607328861446" },
];

// Add language props interface
interface StuffOfPrintMakingProps {
    language?: 'en' | 'fr';
}

const StuffOfPrintMaking: React.FC<StuffOfPrintMakingProps> = ({ language = 'en' }) => {
    const t = translations[language].printing;

    return (
        <div className="min-h-screen bg-void-black text-white">

            {/* HERO SECTION */}
            <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute w-full h-full object-cover"
                >
                    <source src="/videos/printmaking-hero.mp4" type="video/mp4" />
                </video>

                {/* 75% Dark Overlay */}
                <div className="absolute inset-0 bg-black/75"></div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                    <Link
                        to="/"
                        state={{ scrollTo: 'gallery' }}
                        className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors uppercase tracking-widest text-xs mb-8"
                    >
                        <ArrowLeft size={16} /> {t.back}
                    </Link>

                    <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter mb-6">{t.title}</h1>

                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto font-light leading-relaxed mb-10">
                        {t.subtitle}
                    </p>

                    <a
                        href="https://www.skprintmakers.ca/the-stuff-of-printmaking"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 uppercase text-xs tracking-[0.3em] font-bold border border-white hover:bg-white hover:text-black px-8 py-4 transition-all"
                    >
                        {t.learnMore} <ExternalLink size={14} />
                    </a>
                </div>
            </div>

            {/* COLLABORATIVE PRINTMAKING EXHIBITION */}
            <div className="bg-white text-black py-24 px-6">
                <div className="max-w-[1400px] mx-auto">
                    <ScrollReveal animation="animate-slide-up">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1">
                                <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-8">{t.exhibitionTitle}</h2>
                                <p className="text-gray-700 leading-relaxed text-lg text-justify mb-8">
                                    {t.exhibitionDesc}
                                </p>
                                <a
                                    href="https://echoesfromthisland.ca/about.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 uppercase text-xs tracking-[0.3em] font-bold border border-white hover:bg-white hover:text-black px-8 py-4 transition-all"
                                >
                                    {t.learnMore} <ExternalLink size={14} />
                                </a>
                            </div>
                            <div className="order-1 lg:order-2">
                                <img
                                    src="/images/Grimsby-05.jpg"
                                    alt="Collaborative Printmaking"
                                    className="w-full h-auto object-cover shadow-xl"
                                />
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>

            {/* TIKTOK GRID */}
            <div className="p-8 py-24 bg-void-black text-white">
                <div className="max-w-[1600px] mx-auto">
                    <div className="text-center mb-16">
                        <h3 className="text-sm uppercase tracking-[0.4em] text-gray-500 font-bold mb-2">{t.process}</h3>
                        <h2 className="text-3xl font-serif italic">{t.processTitle}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {tikTokVideos.map((video, index) => (
                            <LazyTikTok
                                key={`${video.id}-${index}`}
                                videoId={video.id.split('-')[0]}
                                cite={video.cite}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StuffOfPrintMaking;
