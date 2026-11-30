import {MetadataRoute} from 'next';
export default function sitemap():MetadataRoute.Sitemap {const base=process.env.NEXT_PUBLIC_SITE_URL || 'https://angels-of-good.vercel.app';return ['en','pt-BR','es'].map(locale=>({url:`${base}/${locale}`,alternates:{languages:{en:`${base}/en`,'pt-BR':`${base}/pt-BR`,es:`${base}/es`}}}))}
