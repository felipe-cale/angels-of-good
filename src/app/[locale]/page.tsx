import {copy, type Locale} from '@/lib/copy';
import Campaign from '@/components/Campaign';
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;return <Campaign locale={locale as Locale} t={copy[locale as Locale]}/>}
