// Global site content. Everything here is a placeholder for WordPress-managed
// content (Customizer / Theme options / Settings + REST API).

export const site = {
  name: 'پیکوگیفت',
  nav: {
    products: 'محصولات',
    occasions: 'هدایای مناسبتی',
    corporate: 'سفارش سازمانی',
    magazine: 'مجله پیکوگیفت',
    about: 'درباره ما',
    contact: 'تماس با ما',
    home: 'صفحه اصلی',
  },
  slogan: 'ایده‌هات رو به هدیه تبدیل کن',
  description:
    'پیکوگیفت استودیو تولید و چاپ هدایای اختصاصی است؛ از یک سفارش تکی تا تیراژ سازمانی. ایده‌ی شما را روی محصولات ماندگار تبدیل می‌کنیم.',
  // Order flow destinations — configurable; these become WordPress form URLs.
  orderLinks: {
    personal: '/order?type=personal',
    corporate: '/order?type=corporate',
    // Direct per-product order route; in WordPress this URL pattern is filterable.
    product: (slug: string) => `/order?product=${slug}&type=personal`,
    corporateForm: '/order?type=corporate#request',
    contactForm: '/contact#form',
  },
  contact: {
    // Placeholders only — real values come from WordPress.
    phone: { label: '۰۲۱-XXXXXXX', href: 'tel:0210000000' },
    whatsapp: { label: 'واتس‌اپ پیکوگیفت', href: '#' },
    email: { label: 'info@example.com', href: 'mailto:info@example.com' },
    address: 'آدرس فروشگاه در وردپرس تنظیم می‌شود',
    hours: 'شنبه تا پنجشنبه، ۹ تا ۱۸',
  },
  socials: [
    { id: 'instagram', label: 'اینستاگرام', href: '#' },
    { id: 'bale', label: 'بله', href: '#' },
    { id: 'eitaa', label: 'ایتا', href: '#' },
    { id: 'whatsapp', label: 'واتس‌اپ', href: '#' },
  ],
  steps: [
    { title: 'انتخاب محصول', desc: 'محصول دلخواهت را از دسته‌بندی‌ها انتخاب کن.' },
    { title: 'ارسال طرح یا ایده', desc: 'طرح، عکس یا حتی فقط ایده‌ات را برای ما بفرست.' },
    { title: 'بررسی و تأیید', desc: 'تیم ما نمونه‌ی نهایی را با تو بازبینی و تأیید می‌کند.' },
    { title: 'تولید و چاپ', desc: 'با تجهیزات حرفه‌ای، محصول را با کیفیت تولید می‌کنیم.' },
    { title: 'تحویل سفارش', desc: 'سفارش با بسته‌بندی سالم به دستت می‌رسد.' },
  ],
  whyUs: [
    {
      title: 'تنوع محصولات',
      desc: 'از لیوان و تیشرت تا پازل، قاب عکس و محصولات برش لیزری؛ همه در یک مجموعه.',
      icon: 'Package',
    },
    {
      title: 'چاپ اختصاصی',
      desc: 'طرح دلخواه تو با روش چاپ مناسب جنس محصول، باکیفیت و ماندگار اجرا می‌شود.',
      icon: 'Printer',
    },
    {
      title: 'سفارش تکی و تیراژ',
      desc: 'هم یک هدیه‌ی شخصی، هم سفارش انبوه برای سازمان‌ها و مدارس پذیرفته می‌شود.',
      icon: 'Boxes',
    },
    {
      title: 'تولید ایده‌های اختصاصی',
      desc: 'فقط عکس و متن نمی‌چاپیم؛ ایده‌ی خاص تو را طراحی و به محصول تبدیل می‌کنیم.',
      icon: 'Lightbulb',
    },
  ],
  about: {
    short:
      'پیکوگیفت از یک ایده‌ی ساده شروع شد: هر ایده‌ای می‌تواند به هدیه‌ای تبدیل شود که می‌ماند. ما کنار هم طراحان و تولیدکنندگان، طرح‌های اختصاصی را روی محصولاتی می‌بریم که روزانه استفاده می‌شوند.',
    philosophy:
      'ما باور داریم هدیه‌ی خوب «خریدنی» نیست، «ساخته می‌شود». به همین دلیل به‌جای فروش محصولات آماده، هر سفارش را از صفر و بر اساس ایده‌ی مشتری تولید می‌کنیم؛ از یک لیوان برای دوست تا ۵۰۰ ست هدیه برای یک برند.',
    capabilities: [
      'چاپ روی سیرامیک، منسوجات، چوب و MDF',
      'چاپ لوگو و هویت بصری برند',
      'طراحی اختصاصی توسط تیم گرافیک',
      'تولید تیراژ با کنترل کیفیت مرحله‌ای',
      'بسته‌بندی اختصاصی برای هدایای سازمانی',
      'مشاوره‌ی انتخاب محصول و جنس چاپ',
    ],
  },
  corporateBenefits: [
    { title: 'مشاوره‌ی تخصصی', desc: 'پیشنهاد محصول مناسب با بودجه و هویت برند شما.' },
    { title: 'نمونه‌ی اولیه', desc: 'تأیید نمونه پیش از تولید انبوه سفارش.' },
    { title: 'قیمت پلکانی', desc: 'هرچه تیراژ بالاتر، قیمت واحد پایین‌تر.' },
    { title: 'تحویل زمان‌بندی‌شده', desc: 'ارسال هماهنگ برای رویدادها و مناسبت‌ها.' },
    { title: 'بسته‌بندی برند', desc: 'امکان بسته‌بندی اختصاصی با لوگوی سازمان.' },
    { title: 'پشتیبانی اختصاصی', desc: 'کارشناس ثابت تا تحویل کامل سفارش.' },
  ],
};

export const nav = site.nav;
