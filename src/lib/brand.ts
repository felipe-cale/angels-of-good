import type {Locale} from './copy';
export function brandFor(locale: Locale) {return locale === 'pt-BR' ? {logo:'/images/logo-pt.webp',name:'Anjos do Bem',subtitle:'Angels of Good'} : {logo:'/images/logo-en.webp',name:'Angels of Good',subtitle:'Anjos do Bem'};}
