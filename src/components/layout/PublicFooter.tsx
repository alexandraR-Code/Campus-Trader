import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ScreenId } from '../../types/campus';
import { BrandLogo } from '../common/BrandLogo';

interface PublicFooterProps {
  onNavigate: (screen: ScreenId) => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300 mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <BrandLogo variant="light" onClick={() => onNavigate('home')} />
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Academia de trading y mercados financieros enfocada en disciplina operativa, gestión de riesgo y formación certificada.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white mb-4">Academia</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Catálogo de cursos
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Nosotros
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('newsletters')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Boletines semanales
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Noticias de mercado
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white mb-4">Portales del prototipo</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('classroom')}
                className="hover:text-[#F5B700] transition-colors cursor-pointer"
              >
                Aula virtual (Alumno)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('seller')}
                className="hover:text-[#F5B700] transition-colors cursor-pointer"
              >
                Panel del vendedor
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="hover:text-[#F5B700] transition-colors cursor-pointer"
              >
                Panel del administrador
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('partner')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Conviértete en partner
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white mb-4">Contacto directo</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#F5B700] mt-0.5 shrink-0" strokeWidth={1.75} />
              <span>admisiones@campustrader.edu</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#F5B700] mt-0.5 shrink-0" strokeWidth={1.75} />
              <span className="tabular-nums">+593 2 500 8420</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F5B700] mt-0.5 shrink-0" strokeWidth={1.75} />
              <span>Av. República del Salvador N34-120, Quito</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Campus Trader. Prototipo académico con datos de ejemplo.</p>
          <p>La formación bursátil tiene fines educativos y no constituye asesoría de inversión.</p>
        </div>
      </div>
    </footer>
  );
};
