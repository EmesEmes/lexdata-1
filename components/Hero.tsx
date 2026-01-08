import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ContentData } from '../types';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HeroProps {
  t: ContentData['hero'];
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  const whatsappLink = `https://wa.me/593999999999`;
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-olive-950 overflow-hidden pt-20">
      
      {/* Abstract Background Blurs */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-olive-500/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-olive-800/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <span className="inline-block text-olive-400 font-semibold tracking-wider uppercase mb-6 text-sm md:text-base">
            Lexdata Services
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tighter leading-[1.05]">
            {t.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-stone-300 mb-12 leading-relaxed max-w-2xl font-normal opacity-90">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
            <a 
              href={whatsappLink}
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-white text-olive-950 px-8 py-4 rounded-full text-lg font-medium hover:bg-stone-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95"
            >
              {t.cta}
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a 
              href="#services"
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all border border-white/10"
            >
              Ver Servicios
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements (Visual Interest) */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute right-0 bottom-0 md:bottom-20 md:right-20 lg:right-40 -z-0 opacity-40 md:opacity-100 pointer-events-none"
      >
        {/* Abstract representation of documents/layers */}
        <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-olive-400/10 to-transparent border border-white/10 rounded-[3rem] backdrop-blur-sm transform rotate-6 translate-x-4"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-olive-300/10 to-transparent border border-white/10 rounded-[3rem] backdrop-blur-md transform -rotate-3"></div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};