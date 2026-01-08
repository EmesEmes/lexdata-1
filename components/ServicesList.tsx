import React from 'react';
import { Link } from 'react-router-dom';
import { ContentData } from '../types';
import { motion } from 'framer-motion';
import { Building, FileSignature, Briefcase, Plane, Cpu, ArrowRight } from 'lucide-react';

interface ServicesListProps {
  t: ContentData['services'];
}

const IconMap: Record<string, React.ElementType> = {
  Building,
  FileSignature,
  Briefcase,
  Plane,
  Cpu
};

export const ServicesList: React.FC<ServicesListProps> = ({ t }) => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-6xl font-semibold text-stone-900 tracking-tight mb-6">
            {t.subtitle}
          </h2>
          <p className="text-xl text-stone-500 font-medium">
            {t.title}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.categories.map((category, index) => {
            const Icon = IconMap[category.icon] || Building;
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="group relative bg-[#f5f5f7] rounded-[2rem] p-10 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-black/5 cursor-pointer flex flex-col h-full"
              >
                <div className="mb-8 relative z-10">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-stone-900 shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-stone-900 mb-3 tracking-tight">{category.title}</h3>
                  <p className="text-stone-500 font-medium leading-relaxed">{category.description}</p>
                </div>
                
                <div className="mt-auto space-y-1 relative z-10">
                   {category.services.slice(0, 3).map(s => (
                      <div key={s.id} className="flex items-center text-sm font-semibold text-stone-400 py-1">
                        <span className="w-1.5 h-1.5 bg-stone-300 rounded-full mr-3"></span>
                        {s.title}
                      </div>
                   ))}
                </div>

                {/* Hover overlay button effect */}
                <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <div className="bg-stone-900 text-white p-3 rounded-full">
                        <ArrowRight size={20} />
                    </div>
                </div>
                
                {/* Make whole card clickable link to first service for flow */}
                <Link to={`/services/${category.id}/${category.services[0].id}`} className="absolute inset-0 z-0" aria-label={`View ${category.title}`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};