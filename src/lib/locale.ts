import type { Locale } from './copy';

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'pt-BR' || value === 'es';
}

export function detectLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return 'en';

  const candidates = acceptLanguage
    .split(',')
    .map((entry) => {
      const [rawTag, ...params] = entry.trim().split(';');
      const tag = rawTag.trim().toLowerCase();
      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split('=');
        if (k?.trim().toLowerCase() === 'q' && v !== undefined) {
          const parsed = Number(v.trim());
          q = Number.isFinite(parsed) ? parsed : 0;
        }
      }
      return { tag, q };
    })
    .filter(({ tag, q }) => Boolean(tag) && q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of candidates) {
    if (tag === 'pt' || tag.startsWith('pt-')) return 'pt-BR';
    if (tag === 'es' || tag.startsWith('es-')) return 'es';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
  }

  return 'en';
}
