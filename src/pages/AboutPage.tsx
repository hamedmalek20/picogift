import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { site } from '@/data/site';
import { IMG } from '@/data/images';

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        title="درباره ما"
        subtitle="پیکوگیفت؛ جایی که ایده‌ها به هدیه تبدیل می‌شوند."
        crumbs={[{ label: 'صفحه اصلی', to: '/' }, { label: 'درباره ما' }]}
      />

      <section className="py-12 lg:py-16">
        <div className="container-pg grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 bg-brand/20 rounded-full px-4 py-1.5 text-xs font-bold mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              {site.slogan}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">داستان پیکوگیفت</h2>
            <p className="mt-4 text-steel leading-8">{site.about.short}</p>
            <p className="mt-4 text-steel leading-8">{site.about.philosophy}</p>
            <Link to="/products" className="btn-primary mt-7">
              مشاهده محصولات
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Reveal>
          <Reveal delay={100} className="rounded-4xl overflow-hidden shadow-lift">
            <img src={IMG.screenPrint} alt="کارگاه تولید پیکوگیفت" className="w-full aspect-[4/3] object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container-pg">
          <Reveal><SectionHeading kicker="توانمندی‌ها" title="چه کارهایی از ما برمی‌آید" /></Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {site.about.capabilities.map((c, i) => (
              <Reveal key={c} delay={i * 50} className="flex items-start gap-3 bg-cream rounded-2xl border border-fog p-5">
                <Check className="w-5 h-5 text-brand-dark mt-0.5 shrink-0" />
                <span className="text-sm font-medium leading-7">{c}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-pg">
          <Reveal>
            <div className="rounded-4xl bg-ink text-cream p-8 sm:p-12 text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold">ایده‌ات آماده است؟</h2>
              <p className="mt-3 text-cream/75 leading-8 max-w-xl mx-auto">
                همین حالا طرح یا ایده‌ات را بفرست تا آن را به هدیه‌ای تبدیل کنیم که می‌ماند.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to={site.orderLinks.personal} className="btn-primary">سفارش شخصی</Link>
                <Link to={site.orderLinks.corporate} className="btn-ghost-light">سفارش سازمانی</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
