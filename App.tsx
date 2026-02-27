
import React, { useState, useEffect, Suspense } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { Section } from './types';
import { Language, translations } from './translations';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';
import { FeedbackProvider } from './components/Feedback/FeedbackContext';
import FeedbackOverlay from './components/Feedback/FeedbackOverlay';
import FeedbackButton from './components/Feedback/FeedbackButton';

// Lazy load components
const Home = React.lazy(() => import('./components/Home'));
const CollectionPage = React.lazy(() => import('./components/CollectionPage'));
const StuffOfPrintMaking = React.lazy(() => import('./components/StuffOfPrintMaking'));
const ExpoDart = React.lazy(() => import('./components/ExpoDart'));
const FeedbackRecovery = React.lazy(() => import('./components/FeedbackRecovery'));
const BuilderPage = React.lazy(() => import('./components/BuilderPage'));

// Loading component
const Loading = () => (
  <div className="min-h-screen bg-void-black flex items-center justify-center">
    <div className="animate-pulse text-white text-xl">Loading...</div>
  </div>
);

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);
  const [language, setLanguage] = useState<Language>('en');
  const [pendingScroll, setPendingScroll] = useState<Section | null>(null);

  const location = useLocation();
  const navigate = useNavigate();



  const scrollToSection = (section: Section) => {
    if (section === Section.PRINTING) {
      navigate('/stuff-of-printmaking');
      return;
    }

    if (section === Section.EXPO) {
      navigate('/expo-dart');
      return;
    }

    if (location.pathname !== '/') {
      setPendingScroll(section);
      navigate('/');
    } else {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setCurrentSection(section);
      }
    }
  };

  // Handle pending scroll after navigation or location state
  useEffect(() => {
    const targetSection = pendingScroll || (location.state as any)?.scrollTo;

    if (location.pathname === '/' && targetSection) {
      // Small timeout to ensure DOM is ready
      setTimeout(() => {
        const element = document.getElementById(targetSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setCurrentSection(targetSection);
        }
        setPendingScroll(null);
        // Clear state to prevent scroll on refresh if desired, but tricky with React Router
        window.history.replaceState({}, document.title);
      }, 100);
    }
  }, [location.pathname, pendingScroll, location.state]);

  // Watch route changes to update the active navbar section
  useEffect(() => {
    if (location.pathname === '/stuff-of-printmaking') {
      setCurrentSection(Section.PRINTING);
    } else if (location.pathname === '/expo-dart') {
      setCurrentSection(Section.EXPO);
    } else if (location.pathname === '/illustrations' || location.pathname === '/murals' || location.pathname === '/paintings') {
      setCurrentSection(Section.GALLERY);
    }
  }, [location.pathname]);

  // Scroll spy (only active on Home)
  useEffect(() => {
    if (location.pathname !== '/') return;

    const handleScroll = () => {
      const sections = Object.values(Section);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= window.innerHeight / 2) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <FeedbackProvider>
      <div className="bg-void-black min-h-screen text-white font-sans selection:bg-black selection:text-white">
        <ScrollToTop />
        <FeedbackOverlay />
        <Navbar
          currentSection={currentSection}
          onNavigate={scrollToSection}
          language={language}
          setLanguage={setLanguage}
        />

        <main>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home language={language} onExplore={() => scrollToSection(Section.ABOUT)} />} />
              <Route path="/illustrations" element={<CollectionPage category="illustration" language={language} />} />
              {/* <Route path="/paintings" element={<CollectionPage category="painting" language={language} />} /> */}
              <Route path="/murals" element={<CollectionPage category="mural" language={language} />} />
              <Route path="/stuff-of-printmaking" element={<StuffOfPrintMaking language={language} />} />
              <Route path="/expo-dart" element={<ExpoDart language={language} />} />
              <Route path="/feedback-recovery" element={<FeedbackRecovery />} />
              <Route path="/*" element={<BuilderPage language={language} />} />
            </Routes>
          </Suspense>
        </main>
        <Footer language={language} />
        <FeedbackButton />
      </div>
    </FeedbackProvider>
  );
};

export default App;
