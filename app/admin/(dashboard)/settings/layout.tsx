import type { ReactNode } from 'react';
import { SegmentTabs } from '../SegmentTabs';
import { groups } from './groups';

export default function AdminSettingsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="grid max-w-190 gap-5">
      <div>
        <h1 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-tight">
          Contact details
        </h1>
        <p className="mt-1 text-[0.95rem] font-bold text-ink-soft">
          Used across the header, contact section, footer, and WhatsApp links.
          Each tab saves on its own.
        </p>
      </div>

      <SegmentTabs
        base="/admin/settings"
        label="Contact detail groups"
        tabs={groups.map(({ name, slug }) => ({ name, slug }))}
      />

      {children}
    </div>
  );
}
