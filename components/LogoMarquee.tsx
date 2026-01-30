
import React from 'react';
import { ExternalLink } from 'lucide-react';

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
    { id: '6', name: 'Silver Sun', logo: 'silver_sun_rgb_logo.png', url: 'https://silversunfoundation.org/residence/about/' },
    { id: '7', name: 'SK Arts', logo: 'Untitled design (1).png', url: 'https://sk-arts.ca/' },
    { id: '8', name: 'Barcelona Printmaking', logo: 'Untitled design (2).png', url: 'https://printmakingbarcelona.com/' },
    { id: '9', name: 'SK Printmakers', logo: 'SKPrintmakers_Final-02.webp', url: 'https://www.skprintmakers.ca/the-stuff-of-printmaking' },
    { id: '10', name: 'Station Arts', logo: 'LOGO_BlackTransparent-1-768x765.png', url: 'https://stationarts.com/' },
    { id: '11', name: 'La Cité', logo: 'la-cite-uregina.png', url: 'https://lacite.uregina.ca/en' },
];

const LogoMarquee: React.FC<{ customSponsors?: Sponsor[] }> = ({ customSponsors }) => {
    const displaySponsors = customSponsors || sponsors;

    return (
        <div className="py-12 md:py-24 overflow-hidden bg-void-black relative border-y border-white/5">
            <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

            <div className="flex w-fit animate-scroll space-x-12 md:space-x-24 items-center">
                {/* Double the list to create seamless loop */}
                {[...displaySponsors, ...displaySponsors].map((sponsor, index) => (
                    <a
                        key={`${sponsor.id}-${index}`}
                        href={sponsor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 group relative opacity-50 hover:opacity-100 transition-opacity duration-300"
                    >
                        <img
                            src={`/images/logos/${sponsor.logo}`}
                            alt={sponsor.name}
                            className="h-12 md:h-16 w-auto object-contain transition-all duration-300"
                        />
                    </a>
                ))}
            </div>
        </div>
    );
};

export default LogoMarquee;
