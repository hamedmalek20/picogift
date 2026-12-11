import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import ProductCard from '@/components/ProductCard';
import { categories, getProductsByCategory } from '@/data/catalog';

// /products — all categories + full product listing
// /products/:categorySlug — one category page
export default function CategoryPage() {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') ?? '').trim();

  const category = categorySlug ? categories.find((c) => c.slug === categorySlug) : undefined;

  const filteredProducts = query
    ? categories
        .flatMap((c) => getProductsByCategory(c.slug))
        .filter(
          (p) =>
            p.name.includes(query) ||
            p.short.includes(query) ||
            p.intro.includes(query) ||
            (category?.name ?? '').includes(query)
        )
    : category
      ? getProductsByCategory(category.slug)
      : categories.flatMap((c) => getProductsByCategory(c.slug));

  if (categorySlug && !category) {
    return (
      <main>
        <PageHeader
          title="دسته‌بندی پیدا نشد"
          crumbs={[{ label: 'صفحه اصلی', to: '/' }, { label: 'محصولات', to: '/products' }, { label: 'ناخص' }]}
        />
        <div className="container-pg py-16 text-center">
          <Link to="/products" className="btn-primary">مشاهده همه محصولات</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      {category ? (
        <PageHeader
          title={category.name}
          subtitle={category.description}
          crumbs={[
            { label: 'صفحه اصلی', to: '/' },
            { label: 'محصولات', to: '/products' },
            { label: category.name },
          ]}
        />
      ) : (
        <PageHeader
          title="محصولات پیکوگیفت"
          subtitle="هر محصول از صفر و بر اساس ایده‌ی تو تولید می‌شود؛ دسته‌بندی موردنظرت را انتخاب کن."
          crumbs={[{ label: 'صفحه اصلی', to: '/' }, { label: 'محصولات' }]}
        />
      )}

      {/* Category chips */}
      <section className="border-b border-fog bg-white/60">
        <div className="container-pg py-5 flex gap-2 overflow-x-auto">
          <Chip to="/products" active={!categorySlug} label="همه" />
          {categories.map((c) => (
            <Chip key={c.slug} to={`/products/${c.slug}`} active={categorySlug === c.slug} label={c.name} />
          ))}
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-pg">
          {category && (
            <Reveal className="mb-10">
              <SectionHeading
                align="start"
                kicker="دسته‌بندی"
                title={`${category.name} با چاپ طرح دلخواه`}
                desc={category.short}
              />
            </Reveal>
          )}

          {query && (
            <p className="mb-8 text-sm text-steel">
              نتایج جستجو برای «<span className="font-bold text-ink">{query}</span>»: {filteredProducts.length} محصول
            </p>
          )}

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-4xl border border-fog">
              <SearchX className="w-10 h-10 mx-auto text-steel" />
              <p className="mt-4 font-bold">محصولی مطابق جستجوی تو پیدا نشد</p>
              <p className="text-sm text-steel mt-2">می‌توانی عبارت دیگری را جستجو کنی یا همه‌ی محصولات را ببینی.</p>
              <Link to="/products" className="btn-primary mt-6">همه محصولات</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i, 5) * 60}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}

          {/* Corporate cross-link */}
          <Reveal className="mt-14">
            <div className="rounded-4xl bg-ink text-cream p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold">تیراژ بالا برای سازمان یا مدرسه؟</h2>
                <p className="text-sm text-cream/75 mt-2 leading-7">
                  همه‌ی محصولات این صفحه برای سفارش سازمانی با قیمت پلکانی و بسته‌بندی اختصاصی قابل تولید هستند.
                </p>
              </div>
              <Link to="/corporate" className="btn-primary shrink-0">
                سفارش سازمانی
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function Chip({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium border transition-colors ${
        active ? 'bg-ink text-cream border-ink' : 'bg-white border-fog text-ink-light hover:border-ink'
      }`}
    >
      {label}
    </Link>
  );
}
