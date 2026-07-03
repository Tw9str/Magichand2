import { getSettings } from '@/lib/content';
import { SettingsForm } from './SettingsForm';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="grid max-w-160 gap-6">
      <div>
        <h1 className="font-display text-[1.8rem]">Contact details</h1>
        <p className="mt-1 text-[0.95rem] font-[700] text-ink-soft">
          Used across the header, contact section, footer, and WhatsApp links.
        </p>
      </div>
      <SettingsForm settings={settings} />
    </div>
  );
}
