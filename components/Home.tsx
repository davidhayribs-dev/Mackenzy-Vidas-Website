
import React from 'react';
import Hero from './Hero';
import About from './About';
import Gallery from './Gallery';
import ExhibitionLog from './ExhibitionLog';
import Store from './Store';
import PressMedia from './PressMedia';
import Contact from './Contact';
import ScrollReveal from './ScrollReveal';
import { Section } from '../types';
import { Language } from '../translations';

interface HomeProps {
    language: Language;
    onExplore: () => void;
}

const Home: React.FC<HomeProps> = ({ language, onExplore }) => {
    return (
        <>
            <div id={Section.HOME}>
                <Hero onExplore={onExplore} language={language} />
            </div>

            <div id={Section.ABOUT}>
                <About language={language} />
            </div>

            <div id={Section.GALLERY}>
                <Gallery language={language} />
            </div>

            <div id={Section.ARCHIVE}>
                <ScrollReveal animation="animate-fade-in">
                    <ExhibitionLog language={language} />
                </ScrollReveal>
            </div>

            <div id={Section.STORE}>
                <ScrollReveal animation="animate-fade-in">
                    <Store language={language} />
                </ScrollReveal>
            </div>

            <div id={Section.MEDIA}>
                <ScrollReveal animation="animate-slide-up">
                    <PressMedia language={language} />
                </ScrollReveal>
            </div>

            <div id={Section.CONTACT}>
                <ScrollReveal animation="animate-slide-up">
                    <Contact language={language} />
                </ScrollReveal>
            </div>
        </>
    );
};

export default Home;
