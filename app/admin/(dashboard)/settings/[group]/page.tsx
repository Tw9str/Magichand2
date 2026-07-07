import { notFound } from 'next/navigation';
import { getSettings } from '@/lib/content';
import { SettingsForm } from '../SettingsForm';
import { getGroup } from '../groups';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsGroupPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group: slug } = await params;
  const group = getGroup(slug);
  if (!group) {
    notFound();
  }

  const settings = await getSettings();

  return <SettingsForm group={group} settings={settings} />;
}
