import type { Category, TutorSession } from '../types/tutoring';

export function filterSessions(
  sessions: TutorSession[],
  query: string,
  category: Category | 'All'
): TutorSession[] {
  const q = query.toLowerCase();

  return sessions.filter((s) => {
    const matchesCategory = category === 'All' || s.category === category;
    const matchesQuery = s.subject.toLowerCase().includes(q) || s.tutor.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}