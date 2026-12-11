import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Check, Minus, Plus, Star } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import ProductCard from '@/components/ProductCard';
import { formatPrice } from '@/lib/format';
import { getCategory, getProduct, getRelatedProducts, type ProductModel } from '@/data/catalog';
import { site } from '@/data/site';

export default function ProductPage() {
  const { categorySlug, productSlug } = useParams();
  const product = productSlug ? getProduct(productSlug) : undefined;
  const category = categorySlug ? getCategory(categorySlug) : undefined;

  if (!product || product.categorySlug !== categorySlug) {
    return (
      <main>
        <PageHeader
          title="محصول پیدا نشد"
          crumbs={[{ label: 'صفحه اصلی', to: '/' }, { label: 'محصولات', to: '/products' }, { label: 'ناموجود' }]}
        />
        <div className="container-pg py-16 text-center">
          <Link to="/products" className="btn-primary">مشاهده همه محصولات</Link>
        </div>
      </main>
    );
  }

  const related = getRelatedProducts(product);
  const orderLink = site.orderLinks.product(product.slug);

  return (
    <main>
      <PageHeader
        title={product.name}
        subtitle={product.short}
        crumbs={[
          { label: 'صفحه اصلی', to: '/' },
          { label: 'محصولات', to: '/products' },
          { label: category?.name ?? '', to: `/products/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      {/* A. Product introduction */}
      <section className="py-12 lg:py-16">
        <div className="container-pg grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="rounded-4xl overflow-hidden shadow-card bg-fog">
              <img src={product.image} alt={product.name} className="w-full aspect-[4/3] object-cover" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-steel leading-8">{product.intro}</p>
            <dl className="mt-6 grid sm:grid-cols-2 gap-3">
              {product.specs.slice(0, 4).map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border border-fog px-4 py-3">
                  <dt className="text-xs text-steel">{s.label}</dt>
                  <dd className="text-sm font-bold mt-0.5">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 bg-brand-soft rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-steel">قیمت پایه</span>
                <span className="text-lg font-extrabold">{formatPrice(product.basePrice)}</span>
                {product.priceNote && <span className="block text-xs text-steel mt-1">{product.priceNote}</span>}
              </div>
              <Link to={orderLink} className="btn-primary">
                ثبت سفارش این محصول
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* B. Models & materials — stacked, scroll-to-compare */}
      <ModelsSection productSlug={product.slug} models={product.models} />

      {/* C. Selection guide */}
      <SelectionGuide models={product.models} />

      {/* D. Technical specifications */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-pg">
          <Reveal><SectionHeading align="start" kicker="مشخصات" title="مشخصات فنی" /></Reveal>
          <Reveal delay={80} className="mt-8 max-w-3xl">
            <div className="rounded-3xl border border-fog overflow-hidden bg-cream">
              {product.specs.map((s, i) => (
                <div key={s.label} className={`flex items-center justify-between gap-4 px-6 py-4 ${i % 2 === 0 ? 'bg-white' : ''}`}>
                  <span className="text-sm text-steel">{s.label}</span>
                  <span className="text-sm font-bold text-left">{s.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* F. Product portfolio */}
      <section className="py-14 lg:py-20">
        <div className="container-pg">
          <Reveal><SectionHeading align="start" kicker="نمونه کارها" title={`نمونه‌های ${product.name}`} /></Reveal>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {product.portfolio.map((p, i) => (
              <Reveal key={p.title} delay={i * 60} className="rounded-3xl overflow-hidden shadow-card group relative">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-8 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.title}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. Product FAQ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-pg">
          <Reveal><SectionHeading align="start" kicker="سوالات متداول" title={`سوالات پرتکرار درباره ${product.name}`} /></Reveal>
          <div className="mt-8 max-w-3xl space-y-3">
            {product.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <FaqItem q={f.q} a={f.a} defaultOpen={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. Customer reviews */}
      <section className="py-14 lg:py-20">
        <div className="container-pg">
          <Reveal><SectionHeading align="start" kicker="نظرات" title="نظر مشتریان" /></Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.reviews.map((r, i) => (
              <Reveal key={r.author} delay={i * 60} className="bg-white rounded-3xl p-6 shadow-card flex flex-col">
                <div className="flex gap-0.5" aria-label={`امتیاز ${r.rating} از ۵`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${s < r.rating ? 'fill-brand text-brand' : 'text-fog'}`}
                    />
                  ))}
                </div>
                <p className="text-sm leading-8 mt-4 flex-1">«{r.text}»</p>
                <footer className="mt-4 pt-4 border-t border-fog">
                  <span className="block text-sm font-bold">{r.author}</span>
                  <span className="block text-xs text-steel mt-0.5">{r.role}</span>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* J. Corporate CTA */}
      <section className="pb-14">
        <div className="container-pg">
          <Reveal>
            <div className="rounded-4xl bg-ink text-cream p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-3">
                  <Briefcase className="w-6 h-6 text-brand" />
                  این محصول را در تیراژ سازمانی می‌خواهید؟
                </h2>
                <p className="text-sm text-cream/75 mt-2 leading-7">
                  برای تیراژ بالا قیمت پلکانی، تأیید نمونه‌ی اولیه و بسته‌بندی اختصاصی برند شما فراهم است.
                </p>
              </div>
              <Link to={site.orderLinks.corporate} className="btn-primary shrink-0">
                سفارش سازمانی
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* I. Related products */}
      <section className="pb-20">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="پیشنهاد ما" title="محصولات مرتبط" /></Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ModelsSection({ productSlug, models }: { productSlug: string; models: ProductModel[] }) {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-pg">
        <Reveal>
          <SectionHeading
            align="start"
            kicker="مدل‌ها و جنس‌ها"
            title="همه‌ی مدل‌ها را با هم مقایسه کن"
            desc="مدل‌ها داخل منو پنهان نیستند؛ همه را پشت سر هم ببین و با اسکرول، مناسب‌ترین را انتخاب کن."
          />
        </Reveal>
        <div className="mt-10 space-y-10">
          {models.map((m, i) => (
            <Reveal key={m.id} delay={40}>
              <article className={`rounded-4xl border border-fog overflow-hidden ${i % 2 === 1 ? 'bg-cream' : 'bg-cream/50'}`}>
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className={`aspect-[4/3] lg:aspect-auto ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover min-h-64" />
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col">
                    <span className="text-xs font-bold text-brand-dark bg-brand/15 rounded-full px-3 py-1 self-start">
                      مدل {i + 1}
                    </span>
                    <h3 className="text-xl font-extrabold mt-3">{m.name}</h3>
                    <p className="text-sm text-steel leading-8 mt-2">{m.description}</p>
                    <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                      {m.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-brand-dark mt-1 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-5 rounded-2xl bg-white border border-fog divide-y divide-fog">
                      {m.specs.map((s) => (
                        <div key={s.label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                          <dt className="text-xs text-steel">{s.label}</dt>
                          <dd className="text-xs font-bold text-left">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-6 pt-4 border-t border-fog flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="block text-xs text-steel">قیمت پایه</span>
                        <span className="font-extrabold">{formatPrice(m.basePrice ?? 0)}</span>
                      </div>
                      <Link to={`${site.orderLinks.product(productSlug)}&model=${m.id}`} className="btn-dark !py-2.5 !px-6 text-sm">
                        سفارش این مدل
                        <ArrowLeft className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SelectionGuide({ models }: { models: ProductModel[] }) {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-pg">
        <Reveal>
          <SectionHeading
            align="start"
            kicker="راهنمای انتخاب"
            title="کدام مدل برای من مناسب است؟"
            desc="مقایسه‌ی سریع مدل‌ها بر اساس ویژگی‌های کلیدی؛ جدول را با هم ببین."
          />
        </Reveal>
        <Reveal delay={80} className="mt-8 overflow-x-auto rounded-3xl border border-fog bg-white shadow-card">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="bg-ink text-cream text-xs">
                <th className="px-5 py-4 text-right font-bold">مدل</th>
                <th className="px-5 py-4 text-right font-bold">ویژگی شاخص</th>
                <th className="px-5 py-4 text-right font-bold">متریال</th>
                <th className="px-5 py-4 text-right font-bold">قیمت پایه</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fog">
              {models.map((m, i) => (
                <tr key={m.id} className={i % 2 === 1 ? 'bg-cream/60' : ''}>
                  <td className="px-5 py-4 font-bold">{m.name}</td>
                  <td className="px-5 py-4 text-steel">{m.features[0]}</td>
                  <td className="px-5 py-4 text-steel">{m.specs.find((s) => s.label === 'جنس' || s.label === 'جنس پایه' || s.label === 'جنس قاب')?.value ?? '—'}</td>
                  <td className="px-5 py-4 font-extrabold whitespace-nowrap">{formatPrice(m.basePrice ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function FaqItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-fog bg-cream overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-right"
        aria-expanded={open}
      >
        <span className="text-sm font-bold">{q}</span>
        {open ? <Minus className="w-4 h-4 text-brand-dark shrink-0" /> : <Plus className="w-4 h-4 text-brand-dark shrink-0" />}
      </button>
      {open && <p className="px-5 pb-5 text-sm text-steel leading-8">{a}</p>}
    </div>
  );
}
