
import React, { useRef } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

export interface Sponsor {
    id: string;
    name: string;
    logo: string;
    url: string;
}

const sponsors: Sponsor[] = [
    { id: '1', name: 'Live Arts', logo: '2015-banner-6.png', url: 'https://www.livearts.ca/visual-art-zines-with-mackenzy-vida/' },
    { id: '2', name: 'ACFR', logo: 'acfr-logo.png', url: 'https://acfr.ca/fr/accueil/' },
    { id: '3', name: 'SQEP', logo: 'SQEP-002+-+Branding+-+Logo+-+Vanilla+Haze+-+Horizontal+-+RBG.webp', url: 'https://sqepbiz.ca/' },
    { id: '4', name: 'WebOuest', logo: 'logowebouest-1.png', url: 'https://webouest.ca/videos/explart/' },
    { id: '5', name: 'CCF', logo: 'logo-08.png', url: 'https://conseilculturelfransaskois.ca/murales-communautaires/' },
    { id: '8', name: 'Barcelona Printmaking', logo: 'Untitled design (2).png', url: 'https://printmakingbarcelona.com/' },
    { id: '10', name: 'Station Arts', logo: 'LOGO_BlackTransparent-1-768x765.png', url: 'https://stationarts.com/' },
    { id: '11', name: 'La Cité', logo: 'La Cité_Logo_Color-Couleur_hoz.png', url: 'https://lacite.uregina.ca/en' },
    { id: '12', name: 'RPIRG', logo: 'RPIRG-logo-highres.png', url: 'https://rpirg.org/' },
    { id: '13', name: 'SK Printmakers Final', logo: 'SKPrintmakers_Final-02.png', url: 'https://www.skprintmakers.ca/the-stuff-of-printmaking' },
    { id: '14', name: 'Creative Saskatchewan', logo: 'logo.svg', url: 'https://www.creativesask.ca/' },
    { id: '15', name: 'SK Arts', logo: 'logo.png', url: 'https://sk-arts.ca/' },

];

const LogoMarquee: React.FC<{ customSponsors?: Sponsor[] }> = ({ customSponsors }) => {
    const displaySponsors = customSponsors || sponsors;
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300; // Adjust scroll distance as needed
            const currentScroll = scrollContainerRef.current.scrollLeft;
            scrollContainerRef.current.scrollTo({
                left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="bg-void-black py-12 md:py-24 border-y border-white/5 relative flex overflow-x-hidden group">
            <style>{`
            @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .animate-marquee {
                animation: marquee 30s linear infinite;
            }
            .group:hover .animate-marquee {
                animation-play-state: paused;
            }
            `}</style>

            <div className="flex animate-marquee whitespace-nowrap gap-6 md:gap-8 min-w-max px-4">
                {[...displaySponsors, ...displaySponsors].map((sponsor, index) => {
                    const needsDarkBg = ['1', '2', '3', '4', '6', '15'].includes(sponsor.id);
                    return (
                        <a
                            key={`${sponsor.id}-${index}`}
                            href={sponsor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex-shrink-0 group/logo ${needsDarkBg ? 'bg-black/80 hover:bg-black border border-white/20' : 'bg-white/95 hover:bg-white'} rounded-xl p-6 w-40 h-40 md:w-56 md:h-56 flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 transform`}
                            title={sponsor.name}
                        >
                            <img
                                src={`/images/logos/${sponsor.logo}`}
                                alt={sponsor.name}
                                className={`w-full h-full object-contain transition-all duration-300 pointer-events-none`}
                            />
                        </a>
                    );
                })}
            </div>
        </div>
    );
};

export default LogoMarquee;
