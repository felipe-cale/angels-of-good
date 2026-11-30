import {copy, type Locale} from '@/lib/copy';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return Object.keys(copy).map(locale=>({locale}))}
export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {const {locale}=await params; const t=copy[locale as Locale]; if(!t)return {}; return {title:`${t.year} | Anjos do Bem`, description:t.intro};}
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!(locale in copy))notFound();return <div lang={locale}>{children}</div>}
