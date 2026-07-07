import { redirect } from 'next/navigation';
import { sections } from '../sections';

export default async function AdminContentLocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/admin/content/${locale}/${sections[0].slug}`);
}
