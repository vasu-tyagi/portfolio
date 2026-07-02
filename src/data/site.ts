/**
 * Single source of truth for real-world site facts.
 * Everything here was provided by Vasu — do not add invented values.
 */
export const SITE = {
  name: 'Vasu Tyagi',
  title: 'Vasu Tyagi · engineer across AI and security',
  description:
    'Master of Cybersecurity graduate; engineer working across AI and security. Production systems, and a habit of thinking about how they fail.',
  email: 'vasutyagi13@gmail.com',
  github: 'https://github.com/vasu-tyagi',
  linkedin: 'https://www.linkedin.com/in/vasu-tyagi-ai',
  // Placeholder: set the real channel URL to show YouTube links site-wide.
  youtube: '',
  degree: 'Master of Cybersecurity, Deakin University (completed 2026)',
  descriptor:
    'Master of Cybersecurity graduate; engineer working across AI and security',
} as const;

/** Prefix an internal path with the configured base (`/portfolio`). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
