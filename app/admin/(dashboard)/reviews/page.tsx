import { redirect } from 'next/navigation';
import { tabs } from './tabs';

export default function AdminReviewsPage() {
  redirect(`/admin/reviews/${tabs[0].slug}`);
}
