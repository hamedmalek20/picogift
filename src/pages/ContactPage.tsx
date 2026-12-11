import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2, SendHorizonal } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { submitContactMessage } from '@/lib/supabase';
import { site } from '@/data/site';
import { IMG } from '@/data/images';
import { Instagram, Send, MessageCircle, Phone, Mail, MapPin, Clock } from 'lucide-react';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await submitContactMessage(form);
      setStatus('sent');
      setForm({ name: '', phone: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <main>
      <PageHeader
        title="تماس با ما"
        subtitle="برای مشاوره، سفارش یا هر سؤالی، از راه‌های زیر با ما در ارتباط باش."
        crumbs={[{ label: 'صفحه اصلی', to: '/' }, { label: 'تماس با ما' }]}
      />

      <section className="py-12 lg:py-16">
        <div className="container-pg grid lg:grid-cols-2 gap-10">
          {/* Contact details — placeholders, editable via WordPress later */}
          <Reveal>
            <SectionHeading align="start" kicker="اطلاعات تماس" title="راه‌های ارتباطی" />
            <ul className="mt-8 space-y-4">
              <ContactRow icon={<Phone className="w-5 h-5" />} label="تلفن" value={site.contact.phone.label} href={site.contact.phone.href} />
              <ContactRow icon={<Mail className="w-5 h-5" />} label="ایمیل" value={site.contact.email.label} href={site.contact.email.href} />
              <ContactRow icon={<MapPin className="w-5 h-5" />} label="آدرس" value={site.contact.address} />
              <ContactRow icon={<Clock className="w-5 h-5" />} label="ساعات پاسخگویی" value={site.contact.hours} />
            </ul>

            <h3 className="mt-10 font-bold">شبکه‌های اجتماعی</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <a key={s.id} href={s.href} className="inline-flex items-center gap-2 rounded-full border border-fog bg-white px-5 py-2.5 text-sm font-medium hover:border-brand hover:shadow-card transition-all">
                  {s.id === 'instagram' && <Instagram className="w-4 h-4" />}
                  {s.id === 'bale' && <Send className="w-4 h-4" />}
                  {(s.id === 'eitaa' || s.id === 'whatsapp') && <MessageCircle className="w-4 h-4" />}
                  {s.label}
                </a>
              ))}
            </div>

            <div className="mt-10 rounded-3xl overflow-hidden shadow-card">
              <img src={IMG.workshopCraft} alt="کارگاه پیکوگیفت" className="w-full aspect-[16/7] object-cover" />
            </div>
          </Reveal>

          {/* Working message form — persists to database */}
          <Reveal delay={100}>
            <div className="bg-white rounded-4xl shadow-card p-6 sm:p-8">
              <SectionHeading align="start" kicker="پیام" title="برای ما پیام بگذار" />
              {status === 'sent' ? (
                <div className="mt-8 text-center py-10">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-green-600" />
                  <p className="mt-4 font-bold">پیام تو ثبت شد</p>
                  <p className="text-sm text-steel mt-2">در اولین فرصت با تو تماس می‌گیریم.</p>
                  <button onClick={() => setStatus('idle')} className="btn-outline mt-6">ارسال پیام جدید</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-8 space-y-5">
                  <Field
                    label="نام و نام خانوادگی"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                  />
                  <Field
                    label="شماره تماس"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    required
                    type="tel"
                    dir="rtl"
                  />
                  <div>
                    <label className="block text-sm font-bold mb-2" htmlFor="contact-message">پیام تو</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      dir="rtl"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-2xl border border-fog bg-cream px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-sm text-red-600 bg-red-50 rounded-2xl px-4 py-3">
                      ارسال پیام با خطا مواجه شد؛ دوباره تلاش کن.
                    </p>
                  )}
                  <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        در حال ارسال…
                      </>
                    ) : (
                      <>
                        <SendHorizonal className="w-4 h-4" />
                        ارسال پیام
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function ContactRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <>
      <span className="w-11 h-11 rounded-2xl bg-brand/20 grid place-items-center shrink-0">{icon}</span>
      <span>
        <span className="block text-xs text-steel">{label}</span>
        <span className="block text-sm font-bold mt-0.5">{value}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} className="flex items-center gap-4 rounded-2xl hover:bg-white transition-colors p-2 -m-2">{content}</a>
      ) : (
        <div className="flex items-center gap-4">{content}</div>
      )}
    </li>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  type = 'text',
  dir,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
  dir?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-bold mb-2" htmlFor={`contact-${label}`}>{label}</label>
      <input
        id={`contact-${label}`}
        type={type}
        required={required}
        dir={dir}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-fog bg-cream px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
      />
    </div>
  );
}
