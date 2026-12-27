import { sessions } from '../data/sessions';
import type { TutorSession } from '../types/tutoring';

export function getSessions(): TutorSession[] {
  return sessions;
}

export function getSessionById(id: string): TutorSession | undefined {
  return sessions.find((s) => String(s.id) === id);
}