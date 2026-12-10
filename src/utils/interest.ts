import { VisitRecord } from '../types/campus';

/** Curso que más vio un visitante (por cantidad de visitas a detalle o checkout). */
export const mostViewedCourseId = (
  visits: readonly VisitRecord[],
  visitorId: string
): string | undefined => {
  const counts = new Map<string, number>();
  visits
    .filter((v) => v.visitorId === visitorId && v.courseId)
    .forEach((v) => counts.set(v.courseId!, (counts.get(v.courseId!) ?? 0) + 1));
  let best: string | undefined;
  let bestCount = 0;
  counts.forEach((count, id) => {
    if (count > bestCount) {
      best = id;
      bestCount = count;
    }
  });
  return best;
};
