import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ContentData } from '../types';
import { ArrowLeft, Check, PlayCircle, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceDetailProps {
  t: ContentData['services'];
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ t }) => {
  const { categoryId, serviceId } = useParams<{ categoryId: string; serviceId: string }>();

  // Scroll top on mount
  useEffect(() => {
    window.scrollTo(0,0);
  }, [serviceId]);

  const category = t.categories.find(c => c.id === categoryId);
  const service = category?.services.find(s => s.id === serviceId);

  if (!service || !category) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const whatsappLink = `https://wa.me/593999999999?text=Hola, necesito información sobre ${service.title}`;

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* Navbar spacer is handled by pt-20 */}
      
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12 py-12 md:py-24">
        
        {/* Breadcrumb / Back */}
        <Link to="/#services" className="inline-flex items-center text-stone-500 hover:text-olive-700 transition-colors mb-8 font-medium text-sm">
            <ArrowLeft size={16} className="mr-2" />
            Servicios / {category.title}
        </Link>

        {/* Header */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center md:text-left"
        >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-900 mb-6 tracking-tighter">{service.title}</h1>
            <p className="text-xl md:text-2xl text-stone-500 font-medium leading-relaxed max-w-3xl">{service.description}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-24">
            
            {/* Main Content */}
            <div className="md:col-span-2 space-y-16">
                
                {/* Requirements Section */}
                <section>
                    <h3 className="text-2xl font-bold text-stone-900 mb-8 flex items-center gap-3">
                        Requisitos
                    </h3>
                    <div className="bg-[#f5f5f7] rounded-3xl p-8">
                        <ul className="space-y-4">
                            {service.requirements.map((req, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <div className="mt-1 bg-white p-1 rounded-full text-olive-600 shadow-sm">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-stone-700 font-medium text-lg">{req}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Procedures Section */}
                <section>
                    <h3 className="text-2xl font-bold text-stone-900 mb-8">Procedimiento</h3>
                    <div className="relative border-l-2 border-stone-200 pl-8 space-y-10 py-2">
                         {service.procedures.map((proc, idx) => (
                            <div key={idx} className="relative group">
                                <span className="absolute -left-[43px] top-1 w-8 h-8 bg-stone-100 text-stone-500 text-sm font-bold rounded-full flex items-center justify-center border-4 border-white group-hover:bg-olive-600 group-hover:text-white transition-colors">
                                    {idx + 1}
                                </span>
                                <h4 className="font-bold text-stone-900 text-xl mb-2">{proc}</h4>
                                <p className="text-stone-500">Gestión integral Lexdata.</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Sticky Sidebar */}
            <div className="md:col-span-1">
                <div className="sticky top-32">
                    <div className="bg-stone-900 text-white rounded-[2rem] p-8 shadow-xl">
                        <h3 className="text-xl font-bold mb-4">¿Comenzamos?</h3>
                        <p className="text-stone-400 mb-8 leading-relaxed">
                            Nuestro equipo legal está listo para gestionar este trámite por ti.
                        </p>
                        
                        <a 
                            href={whatsappLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 w-full bg-olive-600 hover:bg-olive-500 text-white py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-olive-500/30 mb-4"
                        >
                            <MessageCircle size={20} />
                            WhatsApp
                        </a>
                        
                        <div className="text-center text-xs text-stone-500 mt-6">
                            Respuesta inmediata en horario laboral.
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};