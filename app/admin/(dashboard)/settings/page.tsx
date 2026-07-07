import { redirect } from 'next/navigation';
import { groups } from './groups';

export default function AdminSettingsPage() {
  redirect(`/admin/settings/${groups[0].slug}`);
}
