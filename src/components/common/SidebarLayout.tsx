import React, { useState } from 'react';
import { LogOut, Menu, X, ArrowLeft } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarLayoutProps {
  portalLabel: string;
  userName: string;
  userMeta: string;
  items: SidebarItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onBackToSite: () => void;
  onLogout?: () => void;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  portalLabel,
  userName,
  userMeta,
  items,
  activeId,
  onSelect,
  onBackToSite,
  onLogout,
  headerAction,
  children
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Con `collapsible` (escritorio) el menú arranca minimizado y los textos
  // aparecen al pasar el mouse o al enfocar con teclado. En móvil se muestra completo.
  const renderSidebar = (collapsible: boolean) => {
    const fade = collapsible
      ? 'opacity-0 group-hover/sb:opacity-100 group-focus-within/sb:opacity-100 transition-opacity duration-200'
      : '';
    return (
      <div className="flex flex-col h-full bg-[#0B1F3A] text-white">
        <div className={`${collapsible ? 'px-5' : 'px-6'} py-5 border-b border-white/10`}>
          <BrandLogo variant="light" onClick={onBackToSite} textClassName={fade} />
          <p className={`mt-2 text-xs text-slate-300 font-medium whitespace-nowrap ${fade}`}>
            {portalLabel}
          </p>
        </div>

        <nav
          className="flex-1 px-3 py-5 space-y-1 overflow-y-auto overflow-x-hidden"
          aria-label={portalLabel}
        >
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.id);
                  setMobileOpen(false);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 ${
                  collapsible ? 'px-4' : 'px-3.5'
                } py-2.5 rounded-lg text-sm font-medium transition-colors text-left whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#047857] text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className={`truncate ${fade}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className={`px-2 ${fade}`}>
            <p className="text-sm font-medium text-white truncate">{userName}</p>
            <p className="text-xs text-slate-400 truncate">{userMeta}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={onBackToSite}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span className={fade}>Volver al sitio público</span>
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogOut className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span className={fade}>Cerrar sesión</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA]">
      {/* Reserva solo el ancho minimizado: al expandirse, el menú se superpone al contenido. */}
      <aside className="hidden lg:block w-[72px] shrink-0 sticky top-0 h-screen z-40">
        <div className="group/sb absolute inset-y-0 left-0 w-[72px] hover:w-64 focus-within:w-64 hover:shadow-2xl focus-within:shadow-2xl overflow-hidden transition-[width,box-shadow] duration-200 ease-out motion-reduce:transition-none">
          <div className="w-64 h-full">{renderSidebar(true)}</div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              aria-label="Cerrar menú lateral"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
            {renderSidebar(false)}
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
              aria-label="Abrir navegación"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-[#6B7280] font-medium truncate">{portalLabel}</p>
              <h1 className="font-display text-lg sm:text-xl font-semibold text-[#0B1F3A] truncate">
                {items.find((i) => i.id === activeId)?.label}
              </h1>
            </div>
          </div>

          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1380px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
