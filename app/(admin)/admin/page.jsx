import AdminApp from './AdminApp';

export const metadata = {
  title: 'Ardanarx System',
  description: 'Ardanarx System — Personal Administration Workspace.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
