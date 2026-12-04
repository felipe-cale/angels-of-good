import { describe, it, expect } from 'vitest';
import { detectLocale, isLocale } from '../src/lib/locale';

describe('locale detection', () => {
  it('validates supported locale tags', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('pt-BR')).toBe(true);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it('matches browser Accept-Language headers including quality weights', () => {
    expect(detectLocale('pt-BR,pt;q=0.9,en-US;q=0.8')).toBe('pt-BR');
    expect(detectLocale('pt-PT,pt;q=0.9')).toBe('pt-BR');
    expect(detectLocale('es-AR,es;q=0.9,en;q=0.8')).toBe('es');
    expect(detectLocale('en-US,en;q=0.9')).toBe('en');
    expect(detectLocale('fr-FR,fr;q=0.9,pt;q=0.8')).toBe('pt-BR');
    expect(detectLocale('en;q=0.5,es;q=0.9')).toBe('es');
  });

  it('ignores q=0 entries and falls back to English for unsupported or empty headers', () => {
    expect(detectLocale('pt-BR;q=0,es;q=0.8')).toBe('es');
    expect(detectLocale('pt;q=0')).toBe('en');
    expect(detectLocale('fr-FR,de-DE;q=0.9')).toBe('en');
    expect(detectLocale('')).toBe('en');
    expect(detectLocale(null)).toBe('en');
    expect(detectLocale(undefined)).toBe('en');
  });
});
