import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Course, CourseLevel } from '../../types/campus';
import { CourseCard } from '../common/CourseCard';

interface CourseCatalogScreenProps {
  courses: Course[];
  onViewDetail: (courseId: string) => void;
  onQuickBuyCourse: (courseId: string) => void;
}

const LEVEL_FILTERS: ('Todos' | CourseLevel)[] = [
  'Todos',
  'Inicial',
  'Intermedio',
  'Avanzado',
  'Ejecutivo'
];

export const CourseCatalogScreen: React.FC<CourseCatalogScreenProps> = ({
  courses,
  onViewDetail,
  onQuickBuyCourse
}) => {
  const [selectedLevel, setSelectedLevel] = useState<'Todos' | CourseLevel>('Todos');
  const [query, setQuery] = useState('');

  const activeCourses = courses.filter((c) => c.active);
  const filteredCourses = activeCourses.filter((course) => {
    const matchesLevel = selectedLevel === 'Todos' || course.level === selectedLevel;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.subtitle.toLowerCase().includes(q);
    return matchesLevel && matchesQuery;
  });

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-semibold text-[#047857] mb-2">Catálogo Académico</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-3 text-balance">
          Programas de trading y formación financiera
        </h1>
        <p className="text-base text-[#6B7280] leading-relaxed">
          Cada programa muestra la cantidad de módulos y clases, además del precio por curso completo, por módulo individual o por clase suelta.
        </p>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F7FA] rounded-lg">
          {LEVEL_FILTERS.map((level) => {
            const active = selectedLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedLevel(level)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#0B1F3A] shadow-sm font-semibold'
                    : 'text-[#6B7280] hover:text-[#0B1F3A]'
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar curso o tema..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
          />
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="font-display text-lg font-semibold text-[#0B1F3A]">
            No encontramos cursos con ese criterio
          </p>
          <p className="text-sm text-[#6B7280] mt-1 mb-4">
            Intenta limpiar el filtro de nivel o buscar otro término.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedLevel('Todos');
              setQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] cursor-pointer"
          >
            Mostrar todos los cursos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              variant="catalog"
              onViewDetail={onViewDetail}
              onBuyCourse={onQuickBuyCourse}
            />
          ))}
        </div>
      )}
    </div>
  );
};
