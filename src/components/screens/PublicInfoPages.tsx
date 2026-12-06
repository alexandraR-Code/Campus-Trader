import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { JOB_OPENINGS, NEWSLETTERS, NEWS_ARTICLES } from '../../data/academyContent';
import { ScreenId } from '../../types/campus';

interface PublicInfoPagesProps {
  screen: 'about' | 'newsletters' | 'news' | 'careers' | 'partner' | 'contact';
  commissionRate: number;
  onNavigate: (screen: ScreenId) => void;
  onOpenRegister: () => void;
}

export const PublicInfoPages: React.FC<PublicInfoPagesProps> = ({
  screen,
  commissionRate,
  onNavigate,
  onOpenRegister
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'Información sobre cursos',
    message: ''
  });

  const [appliedJobId, setAppliedJobId] = useState<string | null>(null);

  if (screen === 'about') {
    return (
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
          <p className="text-xs font-semibold text-[#047857] mb-2">Sobre Campus Trader</p>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mb-4 text-balance">
            Educación financiera seria, transparente y centrada en la preservación del capital
          </h1>
          <p className="text-base text-[#6B7280] leading-relaxed max-w-3xl">
            Campus Trader nació para ofrecer una alternativa rigurosa frente a los cursos informales de internet. Reunimos analistas de divisas, gestores de renta variable y especialistas en psicología operativa en un campus digital ordenado, con verificación de identidad y evaluaciones reales.
          </p>

          <div className="mt-8 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A] mb-2">
                01. Criterio cuantitativo
              </h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Enseñamos a medir esperanza matemática, drawdown y tamaño de posición antes de buscar operaciones.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A] mb-2">
                02. Trazabilidad académica
              </h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Cada estudiante cuenta con registro verificado por cédula y certificados digitales con código único.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A] mb-2">
                03. Acceso modular
              </h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Permite adquirir programas completos, módulos específicos o clases sueltas según necesidad.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'newsletters') {
    return (
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-8">
          <p className="text-xs font-semibold text-[#047857] mb-2">Boletines semanales</p>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mb-3">
            Informes de mercado y gestión de riesgo
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] max-w-2xl mb-6">
            Cada domingo publicamos un resumen técnico y macroeconómico preparado por nuestro equipo docente.
          </p>

          {newsletterSubscribed ? (
            <div className="p-4 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 flex items-center gap-2.5 text-sm text-[#047857] font-medium">
              <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={1.75} />
              <span>Suscripción confirmada para {newsletterEmail}. Recibirás el próximo boletín el domingo.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) setNewsletterSubscribed(true);
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-lg"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="tu.correo@ejemplo.com"
                className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors whitespace-nowrap cursor-pointer"
              >
                Suscribirme al boletín
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4">
          {NEWSLETTERS.map((nl) => (
            <article key={nl.id} className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-2">
                <span className="font-semibold text-[#0B1F3A]">{nl.edition}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{nl.date}</span>
                <span aria-hidden="true">·</span>
                <span>{nl.readTime}</span>
              </div>
              <h2 className="font-display text-lg font-semibold text-[#1F2937] mb-2">{nl.title}</h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">{nl.summary}</p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (screen === 'news') {
    return (
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#047857] mb-2">Actualidad Financiera</p>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A]">Noticias y notas de mercado</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_ARTICLES.map((art) => (
            <article key={art.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-3">
                  <span className="font-semibold text-[#047857]">{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{art.date}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-[#1F2937] mb-3 leading-snug">
                  {art.title}
                </h2>
                <p className="text-sm text-[#6B7280] leading-relaxed">{art.excerpt}</p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs text-[#6B7280]">
                Por {art.author}
              </p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (screen === 'careers') {
    return (
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#047857] mb-2">Talento Campus Trader</p>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mb-2">Trabaja con nosotros</h1>
          <p className="text-sm sm:text-base text-[#6B7280] max-w-2xl">
            Buscamos analistas, docentes y especialistas educativos comprometidos con la enseñanza ética de los mercados.
          </p>
        </div>

        <div className="space-y-4">
          {JOB_OPENINGS.map((job) => {
            const isApplied = appliedJobId === job.id;
            return (
              <div
                key={job.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-1.5">
                    <span className="font-semibold text-[#0B1F3A]">{job.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.modality}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#1F2937] mb-1">
                    {job.title}
                  </h2>
                  <p className="text-sm text-[#6B7280]">{job.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAppliedJobId(job.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isApplied
                      ? 'bg-[#10B981]/15 text-[#047857]'
                      : 'bg-[#047857] text-white hover:bg-[#065F46]'
                  }`}
                >
                  {isApplied ? 'Postulación enviada' : 'Postular al cargo'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (screen === 'partner') {
    return (
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
          <p className="text-xs font-semibold text-[#047857] mb-2">Programa de Aliados Comerciales</p>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mb-4 text-balance">
            Conviértete en partner y recomienda formación real
          </h1>
          <p className="text-base text-[#6B7280] leading-relaxed max-w-3xl mb-8">
            Nuestros vendedores y asesores aliados reciben un código y enlace único de referido. Cada inscripción verificada y compra completada genera una comisión directa del{' '}
            <strong className="text-[#0B1F3A] tabular-nums">{commissionRate}%</strong> sobre el valor del producto adquirido.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200">
              <p className="font-display text-2xl font-bold text-[#047857] tabular-nums">
                {commissionRate}%
              </p>
              <p className="text-sm font-medium text-[#0B1F3A] mt-1">Comisión por venta confirmada</p>
              <p className="text-xs text-[#6B7280] mt-1">Aplica en cursos completos, módulos y clases.</p>
            </div>
            <div className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200">
              <p className="font-display text-2xl font-bold text-[#0B1F3A]">Trazabilidad</p>
              <p className="text-sm font-medium text-[#0B1F3A] mt-1">Clientes y estados en vivo</p>
              <p className="text-xs text-[#6B7280] mt-1">Visualiza quién se registró y quién completó compra.</p>
            </div>
            <div className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200">
              <p className="font-display text-2xl font-bold text-[#0B1F3A]">Pago directo</p>
              <p className="text-sm font-medium text-[#0B1F3A] mt-1">Liquidación a cuenta bancaria</p>
              <p className="text-xs text-[#6B7280] mt-1">Con verificación documental de identidad.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('seller')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
            >
              <span>Abrir Panel del Vendedor</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-200 text-[#0B1F3A] text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span>Registrarme primero como usuario</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Contactanos
  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#047857] mb-2">Atención Institucional</p>
            <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mb-3">Contáctanos</h1>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Resolvemos consultas sobre programas académicos, pagos institucionales, verificación de certificados y postulaciones de partners.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#047857] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-medium text-[#0B1F3A]">Correo de admisiones</p>
                <p className="text-[#6B7280]">admisiones@campustrader.edu</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#047857] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-medium text-[#0B1F3A]">Teléfono de atención</p>
                <p className="text-[#6B7280] tabular-nums">+593 2 500 8420</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#047857] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-medium text-[#0B1F3A]">Oficina principal</p>
                <p className="text-[#6B7280]">Av. República del Salvador N34-120, Quito</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          {contactSent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto" strokeWidth={1.75} />
              <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                Mensaje recibido correctamente
              </h2>
              <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                Un asesor académico responderá a {contactForm.email} dentro de las próximas 24 horas hábiles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setContactSent(false);
                  setContactForm({ name: '', email: '', subject: 'Información sobre cursos', message: '' });
                }}
                className="mt-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-xl font-semibold text-[#0B1F3A] mb-2">
                Envíanos una consulta
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Ej. Andrea Molina"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="andrea@ejemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Asunto</label>
                <select
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]"
                >
                  <option>Información sobre cursos</option>
                  <option>Soporte de pagos o transferencias</option>
                  <option>Programa de partners</option>
                  <option>Verificación de certificados</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Mensaje</label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" strokeWidth={1.75} />
                <span>Enviar consulta</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
