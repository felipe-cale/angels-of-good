import { redirect } from 'next/navigation';
import { cookies, headers } from 'next/headers';
import { detectLocale, isLocale } from '@/lib/locale';

export default async function Home() {
  const jar = await cookies();
  const saved = jar.get('locale')?.value;
  if (isLocale(saved)) {
    redirect(`/${saved}`);
  }
  const hdrs = await headers();
  redirect(`/${detectLocale(hdrs.get('accept-language'))}`);
}
