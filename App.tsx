import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ServicesList } from './components/ServicesList';
import { ServiceDetail } from './components/ServiceDetail';
import { Footer } from './components/Footer';
import { CONTENT } from './constants';
import { Language } from './types';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('es');
  const t = CONTENT[lang];

  const toggleLang = () => {
    setLang(prev => prev === 'es' ? 'en' : 'es');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-stone-50">
        <Navbar lang={lang} toggleLang={toggleLang} t={t.nav} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Hero t={t.hero} />
                <About t={t} />
                <ServicesList t={t.services} />
              </>
            } />
            <Route path="/services/:categoryId/:serviceId" element={<ServiceDetail t={t.services} />} />
          </Routes>
        </main>
        <Footer t={t.footer} />
      </div>
    </Router>
  );
};

export default App;