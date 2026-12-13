import React, { useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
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

const MOBILE_GROUPS: { title: string; ids: ScreenId[] }[] = [
  { title: 'Explorar', ids: ['home', 'catalog', 'about'] },
  { title: 'Novedades', ids: ['newsletters', 'news'] },
  { title: 'Únete', ids: ['careers', 'partner', 'contact'] }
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

        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-3 py-1.5 text-[13px] font-medium text-[#0B1F3A] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Ingresar
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('register')}
            className="px-3 py-1.5 text-[13px] font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Inscríbete
          </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" strokeWidth={1.75} />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          )}
        </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="xl:hidden bg-white border-t border-slate-200 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
          aria-label="Menú móvil"
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-3 space-y-4">
            {MOBILE_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {group.ids.map((id) => {
                    const item = NAV_ITEMS.find((n) => n.id === id)!;
                    const active =
                      currentScreen === item.id ||
                      (item.id === 'catalog' && currentScreen === 'course-detail');
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleLinkClick(item.id)}
                        aria-current={active ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#047857]/10 text-[#047857] font-semibold'
                            : 'text-[#1F2937] font-medium hover:bg-slate-50'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={`w-4 h-4 ${active ? 'text-[#047857]' : 'text-slate-300'}`}
                          strokeWidth={1.75}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
