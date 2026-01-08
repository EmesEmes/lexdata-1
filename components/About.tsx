import React from 'react';
import { ContentData } from '../types';
import { motion } from 'framer-motion';
import { Target, Eye, Globe2 } from 'lucide-react';

interface AboutProps {
  t: ContentData;
}

export const About: React.FC<AboutProps> = ({ t }) => {
  return (
    <section id="about" className="py-32 bg-stone-50">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Intro Statement */}
        <div className="mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-5xl lg:text-6xl font-semibold text-stone-900 leading-[1.15] tracking-tight mb-12 max-w-4xl"
          >
            <span className="text-olive-700">Diseñado para la era digital.</span><br />
            {t.intro.title}
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl text-stone-600 leading-relaxed font-medium"
            >
              {t.intro.text.split('\n')[0]}
            </motion.p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          
          {/* Mission Card - Large Square */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white rounded-[2.5rem] p-10 md:p-14 shadow-sm border border-stone-100 flex flex-col justify-between hover:shadow-xl transition-shadow duration-500"
          >
            <div className="bg-olive-100 w-16 h-16 rounded-2xl flex items-center justify-center text-olive-700 mb-8">
              <Target size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">{t.mission.title}</h3>
              <p className="text-lg text-stone-600 leading-relaxed max-w-lg">{t.mission.text}</p>
            </div>
          </motion.div>

          {/* Vision Card - Tall */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-stone-900 rounded-[2.5rem] p-10 md:p-12 text-white flex flex-col justify-between shadow-xl"
          >
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 backdrop-blur-lg">
              <Eye size={32} />
            </div>
            <div>
               <h3 className="text-2xl font-bold text-white mb-4">{t.vision.title}</h3>
               <p className="text-stone-300 leading-relaxed">{t.vision.text}</p>
            </div>
          </motion.div>

          {/* Extra Graphic Card (Global Reach) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 bg-gradient-to-r from-olive-600 to-olive-500 rounded-[2.5rem] p-10 md:p-14 text-white relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-xl">
                 <h3 className="text-3xl md:text-4xl font-bold mb-4">Alcance Global</h3>
                 <p className="text-olive-100 text-lg">Llevamos tus documentos a cualquier parte de Ecuador o del mundo. Sin filas, sin complicaciones.</p>
              </div>
              <div className="bg-white/20 p-6 rounded-full backdrop-blur-md">
                <Globe2 size={48} />
              </div>
            </div>
            {/* Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};