import React from 'react';
import { ArrowRight, Award, ShieldCheck, Users } from 'lucide-react';
import { ACADEMY_BENEFITS, TESTIMONIALS } from '../../data/academyContent';
import { Course, ScreenId } from '../../types/campus';
import { CourseCard } from '../common/CourseCard';
import { SafeImage } from '../common/SafeImage';

interface PublicHomeScreenProps {
  courses: Course[];
  onNavigate: (screen: ScreenId) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenRegister: () => void;
}

export const PublicHomeScreen: React.FC<PublicHomeScreenProps> = ({
  courses,
  onNavigate,
  onSelectCourse,
  onOpenRegister
}) => {
  const featuredCourses = courses.filter((c) => c.active && c.featured).slice(0, 3);

  return (
    <div>
      {/* Hero Principal */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#047857] tracking-wide mb-3">
                Academia de Trading y Mercados Financieros
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0B1F3A] leading-[1.15] tracking-tight text-balance mb-5">
                Formación seria en trading, basada en gestión de riesgo y criterio técnico.
              </h1>
              <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed max-w-xl mb-8">
                Aprende a analizar divisas, acciones y criptomonedas desde cero con módulos estructurados, aula virtual guiada y certificación verificable.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#047857] text-white font-medium text-sm hover:bg-[#065F46] transition-colors cursor-pointer"
                >
                  <span>Inscríbete</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-200 text-[#0B1F3A] font-medium text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>Explorar cursos</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px]">
                <SafeImage
                  src="/src/assets/images/hero_campus_trader_1796534452384.jpg"
                  alt="Sala de análisis financiero en Campus Trader"
                  fallbackTitle="Campus Trader — Aula Financiera"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                5 programas
              </p>
              <p className="text-sm text-[#6B7280] mt-1">
                Rutas completas por mercado y nivel
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                176 clases
              </p>
              <p className="text-sm text-[#6B7280] mt-1">
                Lecciones grabadas y casos prácticos
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                100% flexible
              </p>
              <p className="text-sm text-[#6B7280] mt-1">
                Compra por curso, módulo o clase suelta
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#047857] tabular-nums">
                Certificado digital
              </p>
              <p className="text-sm text-[#6B7280] mt-1">
                Código único verificable al graduarte
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cursos Destacados */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#047857] mb-2">Oferta Académica</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] text-balance">
              Cursos destacados de la academia
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>Ver los 5 programas completos</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              variant="featured"
              onViewDetail={onSelectCourse}
            />
          ))}
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#047857] mb-2">Por qué Campus Trader</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] text-balance">
              Estructura académica diseñada para construir consistencia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACADEMY_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="p-6 rounded-xl border border-slate-200 bg-[#F5F7FA]/50"
              >
                <span className="font-display text-sm font-bold text-[#047857] tabular-nums">
                  {benefit.number}.
                </span>
                <h3 className="font-display text-lg font-semibold text-[#0B1F3A] mt-2 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#047857] mb-2">Resultados de alumnos</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] text-balance">
            Experiencias verificadas en nuestra aula virtual
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#047857]">{item.courseName}</p>
                <div className="space-y-2.5 text-sm text-[#1F2937] leading-relaxed">
                  <p className="text-[#6B7280]">
                    <span className="font-medium text-[#1F2937]">Antes: </span>
                    {item.beforeText}
                  </p>
                  <p>
                    <span className="font-medium text-[#0B1F3A]">Resultado: </span>
                    {item.outcomeText}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="font-display text-sm font-semibold text-[#0B1F3A]">{item.name}</p>
                <p className="text-xs text-[#6B7280]">
                  {item.role} · {item.organization}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Banda final de accesos institucionales */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-4">
        <div className="bg-[#0B1F3A] rounded-xl p-8 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-balance mb-3">
              Comienza tu formación o explora el programa de partners
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Accede al aula virtual con verificación de identidad única, elige tu ruta de aprendizaje o únete a nuestra red comercial con comisiones transparentes.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4" strokeWidth={1.75} />
              <span>Crear cuenta de alumno</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('partner')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#F5B700]" strokeWidth={1.75} />
              <span>Programa de partners</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#6B7280]">
          <button
            type="button"
            onClick={() => onNavigate('classroom')}
            className="inline-flex items-center gap-1.5 hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#047857]" strokeWidth={1.75} />
            <span>Ir directo al Aula Virtual (Demo)</span>
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('seller')}
            className="hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            Ir al Panel del Vendedor (Demo)
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            Ir al Panel del Administrador (Demo)
          </button>
        </div>
      </section>
    </div>
  );
};
