import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  PlayCircle,
  ShoppingBag
} from 'lucide-react';
import { CheckoutSelection, Course, PurchaseScope } from '../../types/campus';
import { SafeImage } from '../common/SafeImage';

interface CourseDetailScreenProps {
  course: Course;
  onBack: () => void;
  onProceedCheckout: (selection: CheckoutSelection) => void;
}

export const CourseDetailScreen: React.FC<CourseDetailScreenProps> = ({
  course,
  onBack,
  onProceedCheckout
}) => {
  const [expandedModuleId, setExpandedModuleId] = useState<string>(
    course.modules[0]?.id ?? ''
  );
  const [scope, setScope] = useState<PurchaseScope>('course');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    course.modules[0]?.id ?? ''
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    course.modules[0]?.lessons[0]?.id ?? ''
  );

  const selectedModule =
    course.modules.find((m) => m.id === selectedModuleId) ?? course.modules[0];
  const allLessons = course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleNumber: m.number }))
  );
  const selectedLesson =
    allLessons.find((l) => l.id === selectedLessonId) ?? allLessons[0];

  const handleBuy = () => {
    if (scope === 'course') {
      onProceedCheckout({
        courseId: course.id,
        scope: 'course',
        title: `${course.title} — Curso completo`,
        subtitle: `${course.totalModules} módulos · ${course.totalLessons} clases grabadas`,
        price: course.fullPrice
      });
      return;
    }

    if (scope === 'module' && selectedModule) {
      onProceedCheckout({
        courseId: course.id,
        scope: 'module',
        moduleId: selectedModule.id,
        title: `${course.title} — Módulo ${selectedModule.number}`,
        subtitle: `${selectedModule.title} (${selectedModule.lessons.length} clases)`,
        price: course.modulePrice
      });
      return;
    }

    if (scope === 'lesson' && selectedLesson) {
      onProceedCheckout({
        courseId: course.id,
        scope: 'lesson',
        lessonId: selectedLesson.id,
        title: `${course.title} — Clase suelta`,
        subtitle: `Módulo ${selectedLesson.moduleNumber} · Clase ${selectedLesson.number}: ${selectedLesson.title}`,
        price: course.lessonPrice
      });
    }
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#0B1F3A] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
        <span>Volver al catálogo de cursos</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna principal: Información y temario */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[16/9] bg-slate-100">
              <SafeImage
                src={course.image}
                alt={course.title}
                fallbackTitle={course.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] font-medium mb-2">
                <span className="text-[#047857] font-semibold">Nivel {course.level}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{course.totalModules} módulos</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{course.totalLessons} clases</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{course.totalHours} de contenido</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-3">
                {course.title}
              </h1>
              <p className="text-base text-[#1F2937] leading-relaxed mb-6">
                {course.description}
              </p>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div>
                  <span className="text-[#6B7280]">Docente titular: </span>
                  <span className="font-semibold text-[#0B1F3A]">{course.instructor}</span>
                  <span className="text-[#6B7280]"> · {course.instructorRole}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Qué lograrás */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-[#0B1F3A] mb-4">
              Objetivos de aprendizaje
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {course.outcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1F2937]">
                  <Check
                    className="w-4 h-4 text-[#047857] mt-0.5 shrink-0"
                    strokeWidth={2}
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lista de módulos y clases */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                  Plan de estudios: módulos y clases
                </h2>
                <p className="text-sm text-[#6B7280] mt-0.5">
                  Explora las lecciones incluidas en cada módulo del programa.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {course.modules.map((mod) => {
                const isOpen = expandedModuleId === mod.id;
                return (
                  <div key={mod.id} className="border border-slate-200 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedModuleId(isOpen ? '' : mod.id)}
                      className="w-full px-5 py-4 bg-[#F5F7FA] hover:bg-slate-100 transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#047857]">
                          Módulo {mod.number} · {mod.lessons.length} clases
                        </p>
                        <h3 className="font-display text-base font-semibold text-[#0B1F3A] mt-0.5">
                          {mod.title}
                        </h3>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#6B7280] shrink-0" strokeWidth={1.75} />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#6B7280] shrink-0" strokeWidth={1.75} />
                      )}
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-slate-100 bg-white">
                        <div className="px-5 py-3 text-xs text-[#6B7280] bg-white">
                          {mod.description}
                        </div>
                        {mod.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <PlayCircle
                                className="w-4 h-4 text-[#047857] mt-0.5 shrink-0"
                                strokeWidth={1.75}
                              />
                              <div className="min-w-0">
                                <p className="font-medium text-[#1F2937]">
                                  Clase {lesson.number}. {lesson.title}
                                </p>
                                <p className="text-xs text-[#6B7280] mt-0.5">{lesson.summary}</p>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs text-[#6B7280] tabular-nums shrink-0">
                              <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                              {lesson.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Columna derecha: Selector de modalidad de compra */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 lg:sticky lg:top-24 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#047857] mb-1">Modalidad de inscripción</p>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              Elige cómo adquirir este curso
            </h2>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setScope('course')}
              className={`w-full p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                scope === 'course'
                  ? 'border-[#047857] bg-[#047857]/5'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-[#0B1F3A]">
                  Curso completo
                </span>
                <span className="font-display text-base font-bold text-[#047857] tabular-nums">
                  ${course.fullPrice} USD
                </span>
              </div>
              <p className="text-xs text-[#6B7280] mt-1">
                Acceso a los {course.totalModules} módulos ({course.totalLessons} clases) y certificado digital.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setScope('module')}
              className={`w-full p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                scope === 'module'
                  ? 'border-[#047857] bg-[#047857]/5'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-[#0B1F3A]">
                  Por módulo individual
                </span>
                <span className="font-display text-base font-bold text-[#0B1F3A] tabular-nums">
                  ${course.modulePrice} USD
                </span>
              </div>
              <p className="text-xs text-[#6B7280] mt-1">
                Desbloquea todas las lecciones del módulo elegido.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setScope('lesson')}
              className={`w-full p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                scope === 'lesson'
                  ? 'border-[#047857] bg-[#047857]/5'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-[#0B1F3A]">
                  Clase suelta
                </span>
                <span className="font-display text-base font-bold text-[#0B1F3A] tabular-nums">
                  ${course.lessonPrice} USD
                </span>
              </div>
              <p className="text-xs text-[#6B7280] mt-1">
                Ideal para reforzar un tema puntual de tu interés.
              </p>
            </button>
          </div>

          {scope === 'module' && (
            <div>
              <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                Selecciona el módulo
              </label>
              <select
                value={selectedModuleId}
                onChange={(e) => setSelectedModuleId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]"
              >
                {course.modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    Módulo {m.number}: {m.title} ({m.lessons.length} clases)
                  </option>
                ))}
              </select>
            </div>
          )}

          {scope === 'lesson' && (
            <div>
              <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                Selecciona la clase
              </label>
              <select
                value={selectedLessonId}
                onChange={(e) => setSelectedLessonId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]"
              >
                {allLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    M{l.moduleNumber} · Clase {l.number}: {l.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            onClick={handleBuy}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            <span>Comprar ahora</span>
          </button>

          <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-[#6B7280]">
            <p className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#047857] shrink-0" strokeWidth={1.75} />
              <span>Acceso inmediato tras confirmación con código único.</span>
            </p>
            <p>Métodos disponibles: PayPal, Payphone y transferencia bancaria.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};
