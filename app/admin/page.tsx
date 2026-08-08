import type { Metadata } from 'next';
import AdminLeads from '../../components/AdminLeads';

export const metadata: Metadata = {
  title: 'Lead management',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminLeads />;
}
