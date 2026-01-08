import React from 'react';
import { ContentData } from '../types';
import { Scale } from 'lucide-react';

interface FooterProps {
  t: ContentData['footer'];
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-white border-t border-stone-100 pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="flex items-center gap-2">
                <div className="bg-stone-900 p-2 rounded-lg text-white">
                    <Scale size={20} />
                </div>
                <span className="font-semibold text-lg tracking-tight text-stone-900">LEXDATA Services</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24 text-sm">
                <div>
                    <h4 className="font-semibold text-stone-900 mb-4">Empresa</h4>
                    <ul className="space-y-3 text-stone-500">
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Nosotros</a></li>
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Carreras</a></li>
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Prensa</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-stone-900 mb-4">Servicios</h4>
                    <ul className="space-y-3 text-stone-500">
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Inmobiliario</a></li>
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Societario</a></li>
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Notarial</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-stone-900 mb-4">Legal</h4>
                    <ul className="space-y-3 text-stone-500">
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Privacidad</a></li>
                        <li><a href="#" className="hover:text-olive-700 transition-colors">Términos</a></li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400 gap-4">
            <div>
                &copy; {new Date().getFullYear()} Lexdata Services. {t.rights}
            </div>
            <div>
                Ecuador • Worldwide
            </div>
        </div>
      </div>
    </footer>
  );
};