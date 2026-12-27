import { useState } from 'react';
import { getSessions } from '../services/sessionService';
import type { Category } from '../types/tutoring';
import { filterSessions } from '../utils/filterSessions';

export function useSessions() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const filtered = filterSessions(getSessions(), query, category);

  return { query, setQuery, category, setCategory, filtered };
}