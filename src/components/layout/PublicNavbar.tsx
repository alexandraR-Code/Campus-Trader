import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ScreenId } from '../../types/campus';
import { BrandLogo } from '../common/BrandLogo';

interface PublicNavbarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenAuth: (tab: 'login' | 'register') => void;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'home', label: 'Inicio' },
  { id: 'catalog', label: 'Cursos' },
  { id: 'about', label: 'Nosotros' },
  { id: 'newsletters', label: 'Boletines' },
  { id: 'news', label: 'Noticias' },
  { id: 'careers', label: 'Trabaja con nosotros' },
  { id: 'partner', label: 'Conviértete en partner' },
  { id: 'contact', label: 'Contáctanos' }
];

export const PublicNavbar: React.FC<PublicNavbarProps> = ({
  currentScreen,
  onNavigate,
  onOpenAuth
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: ScreenId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <BrandLogo variant="dark" onClick={() => handleLinkClick('home')} />

        <nav className="hidden xl:flex items-center gap-5" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const active =
              currentScreen === item.id ||
              (item.id === 'catalog' && currentScreen === 'course-detail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`text-[13px] font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0B1F3A] border-[#047857]'
                    : 'text-[#6B7280] border-transparent hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-4 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ingresar
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('register')}
            className="px-4 py-2 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inscríbete
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" strokeWidth={1.75} />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5F7FA] text-[#0B1F3A] font-semibold'
                    : 'text-[#1F2937] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-3 border-t border-slate-200 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('login');
              }}
              className="flex-1 py-2.5 text-sm font-medium text-[#0B1F3A] border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Ingresar
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('register');
              }}
              className="flex-1 py-2.5 text-sm font-medium text-white bg-[#047857] rounded-lg hover:bg-[#065F46] cursor-pointer"
            >
              Inscríbete
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
