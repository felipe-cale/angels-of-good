import {redirect} from 'next/navigation';
import {cookies} from 'next/headers';
export default async function Home(){const jar=await cookies();const saved=jar.get('locale')?.value;redirect(saved === 'pt-BR' || saved === 'es' ? `/${saved}` : '/en')}
