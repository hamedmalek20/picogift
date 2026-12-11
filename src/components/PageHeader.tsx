import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  crumbs: { label: string; to?: string }[];
  children?: ReactNode;
}

export function Breadcrumb({ crumbs }: { crumbs: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1 text-xs sm:text-sm text-steel">
      {crumbs.map((c, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronLeft className="w-3.5 h-3.5 opacity-60" />}
          {c.to ? (
            <Link to={c.to} className="hover:text-ink transition-colors">{c.label}</Link>
          ) : (
            <span className="text-ink font-medium">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export default function PageHeader({ title, subtitle, crumbs, children }: PageHeaderProps) {
  return (
    <header className="bg-white border-b border-fog">
      <div className="container-pg py-10 sm:py-14">
        <Breadcrumb crumbs={crumbs} />
        <h1 className="mt-4 text-2xl sm:text-4xl font-extrabold">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-steel leading-8">{subtitle}</p>}
        {children}
      </div>
    </header>
  );
}
