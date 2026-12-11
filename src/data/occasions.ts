import { IMG } from './images';
import type { Product } from './catalog';
import { products } from './catalog';

export interface Occasion {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  hero: string;
  giftIdeas: { title: string; desc: string; image: string }[];
  productSlugs: string[];
}

export const occasions: Occasion[] = [
  {
    slug: 'nowruz',
    name: 'نوروز',
    tagline: 'هدیه‌ای تازه برای بهار',
    intro:
      'نوروز سخت‌ترین و در عین حال قشنگ‌ترین فصل هدیه‌هاست؛ هم برای خانواده و دوستان، هم برای مشتریان و همکاران. ست‌های نوروزی پیکوگیفت با چاپ طرح اختصاصی، بهار را از چند روز پیش‌تر مهمان خانه‌ها می‌کند.',
    hero: IMG.nowruz,
    giftIdeas: [
      { title: 'ست هدیه‌ی نوروزی سازمانی', desc: 'لیوان + جاکلیدی + مگنت با طرح اختصاصی برند شما', image: IMG.nowruz },
      { title: 'قاب عکس عید', desc: 'عکس سال گذشته‌ی خانواده در قاب سفارشی نوروزی', image: IMG.frame },
      { title: 'مگنت ۱۴ معطر عید', desc: 'مگنت با تقویم و شماره‌ی سال نو برای مشتریان', image: IMG.magnet },
    ],
    productSlugs: ['mug-ceramic', 'photo-frame', 'fridge-magnet', 'keychain-custom'],
  },
  {
    slug: 'yalda',
    name: 'شب یلدا',
    tagline: 'بلندترین شب، گرم‌ترین هدیه',
    intro:
      'شب یلدا را با هدیه‌هایی گرم‌تر کنید. از لیوان‌های چاپ‌شده با انار و حافظ تا پازل‌های خانوادگی برای دورهمی؛ یلدا فرصتی است برای هدیه‌هایی که کنار هندوانه و آجیل، جا را تنگ می‌کنند.',
    hero: IMG.yalda,
    giftIdeas: [
      { title: 'لیوان یلدایی', desc: 'چاپ فال حافظ و نقش انار روی لیوان سرامیکی', image: IMG.yalda },
      { title: 'پازل دورهمی', desc: 'پازل عکس خانوادگی برای شب‌های پاییزی', image: IMG.puzzle },
      { title: 'هودی زمستانی', desc: 'چاپ طرح یا شعار مورد علاقه روی هودی گرم', image: IMG.hoodie },
    ],
    productSlugs: ['mug-ceramic', 'custom-puzzle', 'hoodie-custom'],
  },
  {
    slug: 'jashn-taklif',
    name: 'جشن تکلیف',
    tagline: 'یادگاری ماندگار از اولین مسولیت',
    intro:
      'جشن تکلیف، لحظه‌ی خاصی برای بچه‌ها و خانواده‌هاست. اقلام یادبود سفارشی جشن تکلیف، از تندیس‌های کوچک تا ست‌های عکس، این روز را برای همیشه ماندگار می‌کنند.',
    hero: IMG.jashnTaklif,
    giftIdeas: [
      { title: 'تندیس یادبود', desc: 'تندیس کوچک برش‌لیزری با حکاکی نام دانش‌آموز', image: IMG.laser },
      { title: 'قاب عکس جشن', desc: 'عکس روز جشن در قاب سفارشی با تاریخ', image: IMG.frame },
      { title: 'مگنت یادبود', desc: 'مگنت با عکس جشن برای خانواده‌ها', image: IMG.magnet },
    ],
    productSlugs: ['laser-trophy', 'photo-frame', 'fridge-magnet'],
  },
  {
    slug: 'school-events',
    name: 'مناسبت‌های مدارس',
    tagline: 'هدیه‌های آموزشی و یادگاری برای مدرسه',
    intro:
      'از روز معلم و روز دانش‌آموز تا اردوها و جشن‌های پایان سال؛ مدارس نیاز به اقلام سفارشی با تیراژ بالا و قیمت مناسب دارند. پیکوگیفت این نیاز را با کیفیت تضمین‌شده پوشش می‌دهد.',
    hero: IMG.school,
    giftIdeas: [
      { title: 'ست روز معلم', desc: 'لیوان و جاکلیدی با تقدیرنامه‌ی سفارشی', image: IMG.paintingMug },
      { title: 'بج افتخار', desc: 'بج سینه سفارشی برای دانش‌آموزان نمونه', image: IMG.laser },
      { title: 'تیشرت کلاسی', desc: 'تیشرت سفارشی با طرح کلاس و اسامی', image: IMG.tshirtWoman },
    ],
    productSlugs: ['mug-ceramic', 'tshirt-custom', 'laser-trophy', 'fridge-magnet'],
  },
  {
    slug: 'other-occasions',
    name: 'سایر مناسبت‌ها',
    tagline: 'تولد، سالگرد، روز پدر و مادر و...',
    intro:
      'تولد، سالگرد ازدواج، روز پدر، روز مادر، ولنتاین و هر مناسبت شخصی دیگر؛ اگر ایده‌اش را دارید، ما راه تبدیلش به هدیه را بلدیم. کافی است ایده را بگویید.',
    hero: IMG.otherOccasion,
    giftIdeas: [
      { title: 'ست روز پدر', desc: 'لیوان و تیشرت با طرح اختصاصی برای پدر', image: IMG.mugDad },
      { title: 'قاب سالگرد', desc: 'قاب کلاژ عکس‌های سال‌های اول ازدواج', image: IMG.collage },
      { title: 'جاکلیدی عکس‌دار', desc: 'جاکلیدی اکریلیک با عکس دلخواه', image: IMG.keychain },
    ],
    productSlugs: ['mug-ceramic', 'photo-frame', 'keychain-custom', 'tshirt-custom'],
  },
];

export const getOccasion = (slug: string) => occasions.find((o) => o.slug === slug);

export const getOccasionProducts = (occasion: Occasion): Product[] =>
  occasion.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
