import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Briefcase, Sparkles, Package, Printer, Boxes, Lightbulb } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { categories } from '@/data/catalog';
import { occasions } from '@/data/occasions';
import { portfolio } from '@/data/portfolio';
import { articles, magazineCategories } from '@/data/magazine';
import { site } from '@/data/site';
import { IMG } from '@/data/images';

const whyIcons: Record<string, typeof Package> = {
  Package,
  Printer,
  Boxes,
  Lightbulb,
};

export default function Home() {
  const latestArticles = articles.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand/25 blur-3xl" aria-hidden />
        <div className="container-pg relative py-14 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 bg-white shadow-card rounded-full px-4 py-1.5 text-xs font-bold mb-6">
                <Sparkles className="w-3.5 h-3.5 text-brand-dark" />
                تولید و چاپ هدایای اختصاصی
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.25]">
                ایده‌هات رو به{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">هدیه</span>
                  <span className="absolute inset-x-0 bottom-1 top-1/2 bg-brand -z-0 rounded" aria-hidden />
                </span>{' '}
                تبدیل کن
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-steel leading-8 max-w-xl">
                در پیکوگیفت هیچ هدیه‌ای آماده نیست؛ همه‌چیز از ایده‌ی تو شروع می‌شود. طرح دلخواهت را روی لیوان، تیشرت، پازل،
                قاب عکس و ده‌ها محصول دیگر چاپ می‌کنیم؛ از یک سفارش تکی تا تیراژ سازمانی.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={site.orderLinks.personal} className="btn-primary">
                  <ShoppingBag className="w-4 h-4" />
                  سفارش شخصی
                </Link>
                <Link to={site.orderLinks.corporate} className="btn-dark">
                  <Briefcase className="w-4 h-4" />
                  سفارش سازمانی
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="relative max-w-lg mx-auto">
              <div className="rounded-4xl overflow-hidden shadow-lift rotate-1">
                <img
                  src={IMG.masterGift}
                  alt="ست هدایای اختصاصی پیکوگیفت"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 sm:-right-8 w-32 sm:w-44 rounded-3xl overflow-hidden shadow-lift animate-pg-float" style={{ ['--r' as string]: '4deg' }}>
                <img src={IMG.mug} alt="لیوان سفارشی" className="w-full aspect-square object-cover" />
              </div>
              <div
                className="absolute -top-6 -left-3 sm:-left-8 w-28 sm:w-40 rounded-3xl overflow-hidden shadow-lift animate-pg-float"
                style={{ ['--r' as string]: '-5deg', animationDelay: '1.2s' }}
              >
                <img src={IMG.puzzle} alt="پازل سفارشی" className="w-full aspect-square object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product categories */}
      <section className="py-16 lg:py-24">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="محصولات" title="چه چیزی برایت می‌سازیم؟" desc="از لیوان و پوشاک تا پازل و محصولات برش لیزری؛ همه با چاپ اختصاصی طرح تو." /></Reveal>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {categories.slice(0, 10).map((c, i) => (
              <Reveal key={c.slug} delay={i * 50}>
                <Link to={`/products/${c.slug}`} className="group block bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm sm:text-base font-bold">{c.name}</h3>
                    <p className="text-xs text-steel mt-1 leading-6 line-clamp-2">{c.short}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-dark">
                      مشاهده
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why PicoGift */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="چرا ما؟" title="چرا پیکوگیفت؟" /></Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {site.whyUs.map((w, i) => {
              const Icon = whyIcons[w.icon] ?? Package;
              return (
                <Reveal key={w.title} delay={i * 70} className="rounded-3xl border border-fog p-6 hover:border-brand hover:shadow-card transition-all duration-300 bg-cream">
                  <span className="w-12 h-12 rounded-2xl bg-brand/20 grid place-items-center mb-4">
                    <Icon className="w-6 h-6 text-ink" />
                  </span>
                  <h3 className="font-bold">{w.title}</h3>
                  <p className="text-sm text-steel leading-7 mt-2">{w.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to order */}
      <section className="py-16 lg:py-24">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="فرایند سفارش" title="در ۵ قدم به هدیه می‌رسی" /></Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {site.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70} className="relative bg-white rounded-3xl p-6 shadow-card">
                <span className="absolute -top-4 right-6 w-9 h-9 rounded-full bg-brand grid place-items-center font-extrabold shadow-card">
                  {i + 1}
                </span>
                <h3 className="font-bold mt-3">{s.title}</h3>
                <p className="text-sm text-steel leading-7 mt-2">{s.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Portfolio masonry */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="نمونه کارها" title="کارهایی که ساخته‌ایم" /></Reveal>
          <div className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
            {portfolio.slice(0, 8).map((p, i) => (
              <Reveal key={p.id} delay={i * 40} className="break-inside-avoid">
                <figure className="relative rounded-3xl overflow-hidden group">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      p.size === 'tall' ? 'aspect-[3/4]' : p.size === 'wide' ? 'aspect-[4/3]' : 'aspect-square'
                    }`}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="block text-sm font-bold">{p.title}</span>
                    <span className="block text-xs opacity-80 mt-0.5">{p.tag}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate banner */}
      <section className="py-16 lg:py-24">
        <div className="container-pg">
          <Reveal>
            <div className="relative overflow-hidden rounded-4xl bg-ink text-cream">
              <img src={IMG.masterWorkshop} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-30" />
              <div className="relative z-10 p-8 sm:p-14 max-w-2xl">
                <span className="inline-block bg-brand text-ink text-xs font-bold rounded-full px-4 py-1.5 mb-4">سفارش سازمانی</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold">برای برندت، هدیه‌ای متفاوت بساز</h2>
                <p className="mt-4 text-cream/80 leading-8">
                  هدایای تبلیغاتی، اقلام مناسبتی پرسنل و ست‌های رویداد؛ تولید اختصاصی با لوگوی سازمان شما برای شرکت‌ها،
                  مدارس و مجموعه‌ها، در هر تیراژ.
                </p>
                <Link to="/corporate" className="btn-primary mt-7">
                  مشاهده خدمات سفارش سازمانی
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Occasions quick strip */}
      <section className="pb-16 lg:pb-24 -mt-8">
        <div className="container-pg">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {occasions.map((o, i) => (
              <Reveal key={o.slug} delay={i * 50}>
                <Link to={`/occasions/${o.slug}`} className="group relative block rounded-3xl overflow-hidden aspect-[4/3] shadow-card">
                  <img src={o.hero} alt={o.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-ink/45 group-hover:bg-ink/30 transition-colors" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-white font-bold text-sm">{o.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Magazine preview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="مجله" title="از مجله پیکوگیفت" /></Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 70}>
                <Link to={`/magazine/${a.slug}`} className="group block bg-cream rounded-3xl overflow-hidden border border-fog hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={a.image} alt={a.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold text-brand-dark">
                      {magazineCategories.find((c) => c.slug === a.categorySlug)?.name}
                    </span>
                    <h3 className="font-bold mt-2 leading-7">{a.title}</h3>
                    <p className="text-sm text-steel leading-7 mt-2 line-clamp-2">{a.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold">
                      ادامه مطلب
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
