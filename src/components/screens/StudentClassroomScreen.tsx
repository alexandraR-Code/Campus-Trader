import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  Pause,
  Play,
  PlayCircle,
  Printer,
  User
} from 'lucide-react';
import { CertificateRecord, Course, LessonItem, StudentRecord } from '../../types/campus';
import { SidebarItem, SidebarLayout } from '../common/SidebarLayout';
import { SafeImage } from '../common/SafeImage';

interface StudentClassroomScreenProps {
  student: StudentRecord;
  courses: Course[];
  certificates: CertificateRecord[];
  onToggleLessonComplete: (lessonId: string) => void;
  onBuyCourse: (courseId: string) => void;
  onBackToSite: () => void;
  onLogout: () => void;
}

type ClassroomSection = 'mis-cursos' | 'clases' | 'certificados' | 'perfil';

export const StudentClassroomScreen: React.FC<StudentClassroomScreenProps> = ({
  student,
  courses,
  certificates,
  onToggleLessonComplete,
  onBuyCourse,
  onBackToSite,
  onLogout
}) => {
  const [section, setSection] = useState<ClassroomSection>('mis-cursos');

  const unlockedCourses = courses.filter(
    (c) =>
      student.purchasedCourseIds.includes(c.id) ||
      c.modules.some((m) => student.purchasedModuleIds.includes(m.id))
  );
  const lockedCourses = courses.filter(
    (c) =>
      !student.purchasedCourseIds.includes(c.id) &&
      !c.modules.some((m) => student.purchasedModuleIds.includes(m.id))
  );

  const [activeCourseId, setActiveCourseId] = useState<string>(
    unlockedCourses[0]?.id ?? courses[0]?.id
  );
  const activeCourse =
    courses.find((c) => c.id === activeCourseId) ?? courses[0];

  const [activeLessonId, setActiveLessonId] = useState<string>(
    activeCourse?.modules[0]?.lessons[0]?.id ?? ''
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(34);
  const [playbackSpeed, setPlaybackSpeed] = useState<'1x' | '1.25x' | '1.5x'>('1x');

  const sidebarItems: SidebarItem[] = [
    { id: 'mis-cursos', label: 'Mis cursos', icon: <BookOpen className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'clases', label: 'Clases', icon: <PlayCircle className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'certificados', label: 'Certificados', icon: <Award className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'perfil', label: 'Perfil', icon: <User className="w-4 h-4" strokeWidth={1.75} /> }
  ];

  const getCourseProgress = (course: Course) => {
    const lessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
    if (lessonIds.length === 0) return { completed: 0, total: 0, percent: 0 };
    const completed = lessonIds.filter((id) =>
      student.completedLessonIds.includes(id)
    ).length;
    const percent = Math.round((completed / lessonIds.length) * 100);
    return { completed, total: lessonIds.length, percent };
  };

  const isModuleUnlocked = (courseId: string, moduleId: string) =>
    student.purchasedCourseIds.includes(courseId) ||
    student.purchasedModuleIds.includes(moduleId);

  const allLessonsInActive = activeCourse.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleNumber: m.number, moduleTitle: m.title }))
  );
  const currentLesson: (LessonItem & { moduleId: string; moduleNumber: number; moduleTitle: string }) | undefined =
    allLessonsInActive.find((l) => l.id === activeLessonId) ?? allLessonsInActive[0];

  const openCourseInClasses = (course: Course) => {
    setActiveCourseId(course.id);
    setActiveLessonId(course.modules[0]?.lessons[0]?.id ?? '');
    setIsPlaying(false);
    setSection('clases');
  };

  return (
    <SidebarLayout
      portalLabel="Aula Virtual · Campus Trader"
      userName={student.name}
      userMeta={`Cédula ${student.cedula}`}
      items={sidebarItems}
      activeId={section}
      onSelect={(id) => setSection(id as ClassroomSection)}
      onBackToSite={onBackToSite}
      onLogout={onLogout}
      headerAction={
        <div className="text-right">
          <p className="text-xs text-[#6B7280]">Código de acceso</p>
          <p className="font-display text-xs @lg:text-sm font-semibold text-[#0B1F3A] tabular-nums">
            {student.accessCode}
          </p>
        </div>
      }
    >
      {section === 'mis-cursos' && (
        <div className="space-y-10">
          {/* Cursos comprados */}
          <section>
            <div className="mb-5">
              <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                Programas habilitados ({unlockedCourses.length})
              </h2>
              <p className="text-sm text-[#6B7280]">
                Retoma tu última lección y registra tu avance académico.
              </p>
            </div>

            {unlockedCourses.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
                <p className="font-display text-base font-semibold text-[#0B1F3A]">
                  Aún no tienes cursos activos
                </p>
                <p className="text-sm text-[#6B7280] mt-1">
                  Selecciona cualquiera de los programas disponibles abajo para desbloquear tu aula.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 @xl:grid-cols-2 gap-6">
                {unlockedCourses.map((course) => {
                  const prog = getCourseProgress(course);
                  const partialAccess = !student.purchasedCourseIds.includes(course.id);
                  return (
                    <div
                      key={course.id}
                      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[16/9] bg-slate-100">
                        <SafeImage
                          src={course.image}
                          alt={course.title}
                          fallbackTitle={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] mb-1.5">
                            <span className="font-semibold text-[#047857]">
                              {partialAccess ? 'Acceso por módulo' : 'Curso completo activo'}
                            </span>
                            <span>Nivel {course.level}</span>
                          </div>
                          <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                            {course.title}
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#6B7280]">Avance en el aula</span>
                            <span className="font-semibold text-[#047857] tabular-nums">
                              {prog.percent}% ({prog.completed}/{prog.total} clases)
                            </span>
                          </div>
                          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                              style={{ width: `${prog.percent}%` }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openCourseInClasses(course)}
                          className="w-full py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
                        >
                          Continuar clases
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Cursos bloqueados */}
          {lockedCourses.length > 0 && (
            <section>
              <div className="mb-5">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Otros cursos de la academia ({lockedCourses.length})
                </h2>
                <p className="text-sm text-[#6B7280]">
                  Estos programas aparecen bloqueados hasta completar su inscripción.
                </p>
              </div>

              <div className="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 gap-6">
                {lockedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-slate-100">
                      <SafeImage
                        src={course.image}
                        alt={course.title}
                        fallbackTitle={course.title}
                        className="w-full h-full object-cover grayscale opacity-75"
                      />
                      <div className="absolute inset-0 bg-[#0B1F3A]/45 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white/95 text-[#0B1F3A] flex items-center justify-center shadow-sm">
                          <Lock className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-xs text-[#6B7280] mb-1">
                          Nivel {course.level} · {course.totalModules} módulos · {course.totalLessons} clases
                        </p>
                        <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                          {course.title}
                        </h3>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="font-display text-base font-bold text-[#0B1F3A] tabular-nums">
                          ${course.fullPrice} USD
                        </span>
                        <button
                          type="button"
                          onClick={() => onBuyCourse(course.id)}
                          className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
                        >
                          Comprar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {section === 'clases' && (
        <div className="space-y-6">
          {/* Selector de curso activo */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col @lg:flex-row @lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label htmlFor="classroom-course-select" className="text-xs font-medium text-[#6B7280] whitespace-nowrap">
                Curso en pantalla:
              </label>
              <select
                id="classroom-course-select"
                value={activeCourse.id}
                onChange={(e) => {
                  const next = courses.find((c) => c.id === e.target.value);
                  if (next) openCourseInClasses(next);
                }}
                className="px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium text-[#0B1F3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                    {!unlockedCourses.some((u) => u.id === c.id) ? ' (Bloqueado)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {(() => {
              const prog = getCourseProgress(activeCourse);
              return (
                <div className="flex items-center gap-3 min-w-[220px]">
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#047857] tabular-nums whitespace-nowrap">
                    {prog.percent}% completado
                  </span>
                </div>
              );
            })()}
          </div>

          <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-6 items-start">
            {/* Reproductor de video de ejemplo */}
            <div className="@4xl:col-span-7 space-y-4">
              {currentLesson && isModuleUnlocked(activeCourse.id, currentLesson.moduleId) ? (
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="bg-[#0B1F3A] aspect-video relative flex flex-col justify-between p-6 text-white">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>
                        Módulo {currentLesson.moduleNumber} · Clase {currentLesson.number}
                      </span>
                      <span className="tabular-nums">Duración: {currentLesson.duration}</span>
                    </div>

                    <div className="text-center my-auto px-4">
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-16 h-16 rounded-full bg-[#047857] hover:bg-[#065F46] text-white inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer mb-4"
                        aria-label={isPlaying ? 'Pausar clase' : 'Reproducir clase'}
                      >
                        {isPlaying ? (
                          <Pause className="w-7 h-7" strokeWidth={1.75} />
                        ) : (
                          <Play className="w-7 h-7 ml-0.5" strokeWidth={1.75} />
                        )}
                      </button>
                      <p className="font-display text-lg font-semibold text-balance">
                        {currentLesson.title}
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        {isPlaying
                          ? `Reproduciendo demostración en aula virtual (${playbackSpeed})`
                          : 'Reproductor de ejemplo · Pulsa reproducir para simular la clase'}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={videoProgress}
                        onChange={(e) => setVideoProgress(Number(e.target.value))}
                        aria-label="Progreso del video"
                        className="w-full accent-[#10B981] cursor-pointer"
                      />
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span className="tabular-nums">{videoProgress}% visto</span>
                        <div className="flex items-center gap-1.5">
                          {(['1x', '1.25x', '1.5x'] as const).map((spd) => (
                            <button
                              key={spd}
                              type="button"
                              onClick={() => setPlaybackSpeed(spd)}
                              className={`px-2 py-0.5 rounded text-xs cursor-pointer ${
                                playbackSpeed === spd
                                  ? 'bg-[#047857] text-white'
                                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
                              }`}
                            >
                              {spd}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[#047857]">
                          {currentLesson.moduleTitle}
                        </p>
                        <h2 className="font-display text-xl font-semibold text-[#0B1F3A] mt-0.5">
                          Clase {currentLesson.number}. {currentLesson.title}
                        </h2>
                      </div>

                      {(() => {
                        const done = student.completedLessonIds.includes(currentLesson.id);
                        return (
                          <button
                            type="button"
                            onClick={() => onToggleLessonComplete(currentLesson.id)}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                              done
                                ? 'bg-[#10B981]/15 text-[#047857]'
                                : 'bg-[#047857] text-white hover:bg-[#065F46]'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
                            <span>{done ? 'Clase completada' : 'Marcar como completada'}</span>
                          </button>
                        );
                      })()}
                    </div>

                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      {currentLesson.summary}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="inline-flex items-center gap-2 text-[#1F2937]">
                        <FileText className="w-4 h-4 text-[#047857]" strokeWidth={1.75} />
                        <span>Guía descargable: Hoja_Trabajo_Clase_{currentLesson.number}.pdf</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleLessonComplete(currentLesson.id)}
                        className="inline-flex items-center gap-1.5 text-[#047857] font-medium hover:underline cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Material de apoyo</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-slate-100 text-[#0B1F3A] flex items-center justify-center mx-auto">
                    <Lock className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                    Contenido bloqueado
                  </h2>
                  <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                    Adquiere este programa completo o el módulo seleccionado para reproducir las clases en el aula virtual.
                  </p>
                  <button
                    type="button"
                    onClick={() => onBuyCourse(activeCourse.id)}
                    className="px-5 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] cursor-pointer"
                  >
                    Comprar acceso ahora
                  </button>
                </div>
              )}
            </div>

            {/* Lista de módulos y clases */}
            <div className="@4xl:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200">
                <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Módulos y clases del curso
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {activeCourse.modules.length} módulos · {activeCourse.totalLessons} lecciones totales
                </p>
              </div>

              <div className="max-h-[580px] overflow-y-auto divide-y divide-slate-200">
                {activeCourse.modules.map((mod) => {
                  const unlocked = isModuleUnlocked(activeCourse.id, mod.id);
                  return (
                    <div key={mod.id}>
                      <div className="px-5 py-3.5 bg-[#F5F7FA] flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#047857]">
                            Módulo {mod.number} · {mod.lessons.length} clases
                          </p>
                          <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                            {mod.title}
                          </p>
                        </div>
                        {!unlocked && (
                          <button
                            type="button"
                            onClick={() => onBuyCourse(activeCourse.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0B1F3A] text-white text-xs font-medium cursor-pointer shrink-0"
                          >
                            <Lock className="w-3 h-3" strokeWidth={1.75} />
                            <span>Comprar</span>
                          </button>
                        )}
                      </div>

                      <div className="divide-y divide-slate-100">
                        {mod.lessons.map((lesson) => {
                          const selected = currentLesson?.id === lesson.id;
                          const completed = student.completedLessonIds.includes(lesson.id);
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => {
                                setActiveLessonId(lesson.id);
                                setIsPlaying(false);
                              }}
                              className={`w-full px-5 py-3 flex items-center justify-between gap-3 text-left text-xs transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#047857]/10 text-[#0B1F3A] font-semibold'
                                  : 'hover:bg-slate-50 text-[#1F2937]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                {!unlocked ? (
                                  <Lock className="w-3.5 h-3.5 text-[#6B7280] shrink-0" strokeWidth={1.75} />
                                ) : completed ? (
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#10B981] shrink-0"
                                    strokeWidth={2}
                                  />
                                ) : (
                                  <PlayCircle
                                    className="w-4 h-4 text-[#047857] shrink-0"
                                    strokeWidth={1.75}
                                  />
                                )}
                                <span className="truncate">
                                  {lesson.number}. {lesson.title}
                                </span>
                              </div>
                              <span className="text-[#6B7280] tabular-nums shrink-0">
                                {lesson.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {section === 'certificados' && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Certificados digitales emitidos
            </h2>
            <p className="text-sm text-[#6B7280]">
              Acreditaciones oficiales emitidas al completar un programa con código de verificación único.
            </p>
          </div>

          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="bg-white rounded-xl border-2 border-[#F5B700] p-6 @lg:p-10 shadow-sm relative overflow-hidden"
            >
              <div className="border border-[#F5B700]/45 rounded-lg p-6 @lg:p-8 bg-gradient-to-br from-white via-[#FFFDF5] to-[#FEF9E6]">
                <div className="flex flex-col @lg:flex-row @lg:items-center justify-between gap-4 pb-6 border-b border-[#F5B700]/30">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1F3A] text-[#F5B700] flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-display text-xs font-semibold text-[#0B1F3A]">
                        CAMPUS TRADER · CERTIFICACIÓN ACADÉMICA
                      </p>
                      <p className="text-xs text-[#6B7280] tabular-nums">
                        Código de verificación: {cert.verificationCode}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-medium hover:bg-[#132F54] transition-colors self-start cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#F5B700]" strokeWidth={1.75} />
                    <span>Imprimir certificado</span>
                  </button>
                </div>

                <div className="py-8 text-center space-y-3">
                  <p className="text-xs font-medium text-[#6B7280]">
                    Se otorga el presente certificado digital a
                  </p>
                  <h3 className="font-display text-2xl @lg:text-3xl font-bold text-[#0B1F3A]">
                    {cert.studentName}
                  </h3>
                  <p className="text-xs text-[#6B7280] tabular-nums">
                    Documento de identidad N.º {cert.studentCedula}
                  </p>
                  <p className="text-sm text-[#1F2937] max-w-xl mx-auto pt-2 leading-relaxed">
                    Por haber aprobado satisfactoriamente el programa de especialización{' '}
                    <strong className="text-[#0B1F3A]">{cert.courseTitle}</strong> con una carga académica de{' '}
                    <span className="tabular-nums">{cert.hoursCompleted}</span>.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#F5B700]/30 grid grid-cols-1 @lg:grid-cols-3 gap-4 text-xs text-center @lg:text-left">
                  <div>
                    <p className="text-[#6B7280]">Fecha de emisión</p>
                    <p className="font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                      {cert.issuedDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6B7280]">Docente titular</p>
                    <p className="font-semibold text-[#0B1F3A] mt-0.5">{cert.instructor}</p>
                  </div>
                  <div className="@lg:text-right">
                    <p className="text-[#6B7280]">Estado de validez</p>
                    <p className="font-semibold text-[#047857] mt-0.5">
                      Verificado y vigente
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {section === 'perfil' && (
        <div className="max-w-4xl bg-white border border-slate-200 rounded-xl p-6 @lg:p-8 space-y-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Perfil del estudiante
            </h2>
            <p className="text-sm text-[#6B7280]">
              Información personal verificada mediante documento de identidad único.
            </p>
          </div>

          <div className="grid grid-cols-1 @lg:grid-cols-2 gap-5 text-sm">
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Nombre completo</p>
              <p className="font-medium text-[#1F2937]">{student.name}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Cédula verificada</p>
              <p className="font-medium text-[#1F2937] tabular-nums">{student.cedula}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Correo electrónico</p>
              <p className="font-medium text-[#1F2937]">{student.email}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Teléfono</p>
              <p className="font-medium text-[#1F2937] tabular-nums">{student.phone}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Código único de acceso</p>
              <p className="font-semibold text-[#047857] tabular-nums">{student.accessCode}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Fecha de ingreso</p>
              <p className="font-medium text-[#1F2937] tabular-nums">{student.joinedAt}</p>
            </div>
          </div>
        </div>
      )}
    </SidebarLayout>
  );
};
