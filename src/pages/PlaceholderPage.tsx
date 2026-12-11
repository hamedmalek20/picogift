import { Link } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';

// Placeholder page used until the full page is built in the next iteration.
export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <main>
      <PageHeader
        title={title}
        subtitle="این صفحه در ادامه تکمیل می‌شود."
        crumbs={[{ label: 'صفحه اصلی', to: '/' }, { label: title }]}
      />
      <div className="container-pg py-16 text-center">
        <Link to="/" className="btn-primary">بازگشت به صفحه اصلی</Link>
      </div>
    </main>
  );
}
