import React from 'react';
import { ArrowRight, BookOpen, Layers, PlayCircle } from 'lucide-react';
import { Course } from '../../types/campus';
import { SafeImage } from './SafeImage';

interface CourseCardProps {
  course: Course;
  variant?: 'featured' | 'catalog';
  onViewDetail: (courseId: string) => void;
  onBuyCourse?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  variant = 'catalog',
  onViewDetail,
  onBuyCourse
}) => {
  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md">
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <SafeImage
          src={course.image}
          alt={course.title}
          fallbackTitle={course.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#6B7280] font-medium mb-2">
          <span className="text-[#0B1F3A] font-semibold">Nivel {course.level}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.totalModules} módulos</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.totalLessons} clases</span>
        </div>

        <h3 className="font-display text-xl font-semibold text-[#1F2937] mb-2 leading-snug">
          {course.title}
        </h3>

        <p className="text-sm text-[#6B7280] leading-relaxed mb-5 flex-1">
          {course.subtitle}
        </p>

        {variant === 'catalog' && (
          <div className="border-t border-slate-100 pt-4 mb-5 grid grid-cols-3 gap-2 text-xs">
            <div>
              <div className="flex items-center gap-1 text-[#6B7280] mb-0.5">
                <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Curso</span>
              </div>
              <span className="font-display font-semibold text-[#0B1F3A] text-sm tabular-nums">
                ${course.fullPrice}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#6B7280] mb-0.5">
                <Layers className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Por módulo</span>
              </div>
              <span className="font-display font-semibold text-[#1F2937] text-sm tabular-nums">
                ${course.modulePrice}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#6B7280] mb-0.5">
                <PlayCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Clase suelta</span>
              </div>
              <span className="font-display font-semibold text-[#1F2937] text-sm tabular-nums">
                ${course.lessonPrice}
              </span>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          {variant === 'featured' ? (
            <>
              <div>
                <span className="block text-xs text-[#6B7280]">Programa completo</span>
                <span className="font-display text-lg font-bold text-[#0B1F3A] tabular-nums">
                  ${course.fullPrice} USD
                </span>
              </div>
              <button
                type="button"
                onClick={() => onViewDetail(course.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver curso</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </>
          ) : (
            <div className="w-full flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onViewDetail(course.id)}
                className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-[#0B1F3A] text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                Ver programa
              </button>
              {onBuyCourse && (
                <button
                  type="button"
                  onClick={() => onBuyCourse(course.id)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Comprar
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
