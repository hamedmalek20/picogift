import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Send, MessageCircle } from 'lucide-react';
import { site } from '@/data/site';
import { categories } from '@/data/catalog';
import { occasions } from '@/data/occasions';

export default function Footer() {
  const year = '۱۴۰۴';
  return (
    <footer className="bg-ink text-cream/80 mt-20">
      <div className="container-pg py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-brand grid place-items-center font-extrabold text-ink text-lg">P</span>
            <span className="font-extrabold text-lg text-cream">{site.name}</span>
          </div>
          <p className="text-sm leading-7">{site.description}</p>
          <p className="text-sm font-bold text-brand">{site.slogan}</p>
        </div>

        <div>
          <h3 className="text-cream font-bold mb-4 text-sm">دسترسی سریع</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-brand transition-colors">صفحه اصلی</Link></li>
            <li><Link to="/products" className="hover:text-brand transition-colors">محصولات</Link></li>
            <li><Link to="/occasions" className="hover:text-brand transition-colors">هدایای مناسبتی</Link></li>
            <li><Link to="/corporate" className="hover:text-brand transition-colors">سفارش سازمانی</Link></li>
            <li><Link to="/magazine" className="hover:text-brand transition-colors">مجله پیکوگیفت</Link></li>
            <li><Link to="/about" className="hover:text-brand transition-colors">درباره ما</Link></li>
            <li><Link to="/contact" className="hover:text-brand transition-colors">تماس با ما</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-cream font-bold mb-4 text-sm">دسته‌بندی محصولات</h3>
          <ul className="space-y-2.5 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`} className="hover:text-brand transition-colors">{c.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/products" className="text-brand hover:underline">مشاهده همه محصولات</Link>
            </li>
          </ul>
          <h3 className="text-cream font-bold mb-3 mt-6 text-sm">مناسبت‌ها</h3>
          <ul className="space-y-2 text-sm">
            {occasions.map((o) => (
              <li key={o.slug}>
                <Link to={`/occasions/${o.slug}`} className="hover:text-brand transition-colors">{o.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="text-cream font-bold mb-4">اطلاعات تماس</h3>
          <p className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-brand shrink-0" /><span dir="ltr">{site.contact.phone.label}</span></p>
          <p className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-brand shrink-0" /><span dir="ltr">{site.contact.email.label}</span></p>
          <p className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-brand shrink-0" />{site.contact.address}</p>
          <div className="flex items-center gap-2 pt-3">
            {site.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-brand hover:text-ink transition-colors"
              >
                {s.id === 'instagram' && <Instagram className="w-4 h-4" />}
                {s.id === 'bale' && <Send className="w-4 h-4" />}
                {(s.id === 'eitaa' || s.id === 'whatsapp') && <MessageCircle className="w-4 h-4" />}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-pg py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>© {year} {site.name} — تمامی حقوق محفوظ است.</p>
          <p>{site.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
