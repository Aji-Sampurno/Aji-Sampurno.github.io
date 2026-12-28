export type Lang = 'id' | 'en';

/**
 * Prefixes an internal path with Astro's configured BASE_URL
 * so links work on both https://user.github.io/ and https://user.github.io/repo/.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export function getHomePath(lang: Lang): string {
  return lang === 'en' ? withBase('/en/') : withBase('/');
}

export function getProjectPath(lang: Lang, slug: string): string {
  return lang === 'en'
    ? withBase(`/en/projects/${slug}/`)
    : withBase(`/proyek/${slug}/`);
}
