import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { Article } from '../../../components/article';
import { bridge, tokenPattern } from '../../../lib/preview';
import { Refresh } from './refresh';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Draft preview', robots: { index: false, follow: false } };
export default async function Preview({ params }: {params: Promise<{id: string}>}) {
  const { id } = await params;
  const token = (await cookies()).get('moko_preview')?.value;
  if (!token || !tokenPattern.test(token)) notFound();
  const entry = await bridge('read', token);
  if (!entry || String(entry.id) !== id) notFound();
  if (typeof entry.title !== 'string' || typeof entry.content !== 'string') throw new Error('Invalid draft from WordPress');
  return <><Article title={entry.title} content={entry.content} preview /><Refresh /></>;
}
