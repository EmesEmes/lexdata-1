import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Scale } from 'lucide-react';
import { Language, ContentData } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  lang: Language;
  toggleLang: () => void;
  t: ContentData['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ lang, toggleLang, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappLink = `https://wa.me/593999999999`;

  // Dynamic text color based on background (Hero is dark, others are light)
  const isDarkBg = isHome && !scrolled;
  const textColor = isDarkBg ? 'text-white' : 'text-stone-900';
  const logoColor = isDarkBg ? 'text-white' : 'text-olive-900';
  const buttonBg = isDarkBg ? 'bg-white text-olive-900' : 'bg-olive-900 text-white';

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-stone-200/50 py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group z-50">
              <div className={`p-2 rounded-xl transition-colors ${isDarkBg ? 'bg-white/10 backdrop-blur-md' : 'bg-olive-100'}`}>
                <Scale size={20} className={logoColor} />
              </div>
              <div className="flex flex-col">
                <span className={`font-semibold text-lg leading-none tracking-tight ${textColor}`}>LEXDATA</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className={`hidden md:flex items-center space-x-1 ${scrolled ? 'bg-stone-100/50 p-1 rounded-full' : ''}`}>
              {[
                { name: t.home, link: "/" },
                { name: t.about, link: "/#about" },
                { name: t.services, link: "/#services" }
              ].map((item) => (
                item.link.startsWith('/') && !item.link.includes('#') ? 
                <Link key={item.name} to={item.link} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${isDarkBg ? 'text-stone-200 hover:text-white hover:bg-white/10' : 'text-stone-600 hover:text-stone-900 hover:bg-white shadow-sm'}`}>
                  {item.name}
                </Link> :
                <a key={item.name} href={item.link} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${isDarkBg ? 'text-stone-200 hover:text-white hover:bg-white/10' : 'text-stone-600 hover:text-stone-900 hover:bg-white shadow-sm'}`}>
                  {item.name}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
               {/* Lang Toggle */}
              <button 
                onClick={toggleLang}
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${isDarkBg ? 'text-stone-300 hover:text-white hover:bg-white/10' : 'text-stone-500 hover:text-stone-900 bg-stone-100'}`}
              >
                <Globe size={14} />
                <span>{lang.toUpperCase()}</span>
              </button>

              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95 ${buttonBg}`}
              >
                {t.contact}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4 z-50">
              <button 
                onClick={toggleLang}
                className={`text-xs font-bold ${textColor}`}
              >
                {lang.toUpperCase()}
              </button>
              <button onClick={() => setIsOpen(!isOpen)} className={textColor}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-stone-50 md:hidden pt-28 px-6"
          >
            <div className="flex flex-col space-y-6 text-center">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-stone-900">{t.home}</Link>
              <a href="#about" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-stone-900">{t.about}</a>
              <a href="#services" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-stone-900">{t.services}</a>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-olive-900 text-white text-lg font-medium py-4 rounded-2xl mt-8"
              >
                {t.contact}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};