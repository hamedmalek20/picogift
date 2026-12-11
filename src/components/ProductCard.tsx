import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { formatPrice } from '@/lib/format';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.categorySlug}/${product.slug}`}
      className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden bg-fog">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-bold">{product.name}</h3>
        <p className="text-sm text-steel leading-7 mt-1.5 line-clamp-2">{product.short}</p>
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <span className="text-sm font-extrabold text-ink">
            از {formatPrice(product.basePrice)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-dark">
            جزئیات و سفارش
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
