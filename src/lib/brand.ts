import type { Locale } from './copy';

export function brandFor(locale: Locale) {
  if (locale === 'pt-BR') {
    return {
      logo: '/images/logo-pt.webp',
      name: 'Anjos do Bem',
      subtitle: 'Zona Oeste · Rio de Janeiro',
    };
  }
  if (locale === 'es') {
    return {
      logo: '/images/logo-en.webp',
      name: 'Anjos do Bem',
      subtitle: 'Ángeles del Bien',
    };
  }
  return {
    logo: '/images/logo-en.webp',
    name: 'Anjos do Bem',
    subtitle: 'Angels of Good',
  };
}
