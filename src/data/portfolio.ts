import { IMG } from './images';

export interface PortfolioItem {
  id: string;
  title: string;
  tag: string;
  image: string;
  // Masonry height hint in rows; keeps grid varied before real photos arrive.
  size: 'tall' | 'wide' | 'regular';
}

export const portfolio: PortfolioItem[] = [
  { id: 'p1', title: 'ست هدیه‌ی سازمانی نوروزی', tag: 'سفارش سازمانی', image: IMG.masterWrapping, size: 'tall' },
  { id: 'p2', title: 'چاپ تصویرسازی روی لیوان', tag: 'چاپ اختصاصی', image: IMG.mug, size: 'regular' },
  { id: 'p3', title: 'تیشرت تیم ورزشی', tag: 'پوشاک تیمی', image: IMG.tshirtWoman, size: 'regular' },
  { id: 'p4', title: 'کارگاه چاپ سیلک', tag: 'پشت صحنه', image: IMG.screenPrint, size: 'wide' },
  { id: 'p5', title: 'مگنت و اقلام تبلیغاتی', tag: 'سفارش سازمانی', image: IMG.magnet, size: 'regular' },
  { id: 'p6', title: 'پازل عکس خانوادگی', tag: 'هدیه‌ی شخصی', image: IMG.puzzle, size: 'regular' },
  { id: 'p7', title: 'بسته‌بندی هدیه', tag: 'بسته‌بندی', image: IMG.giftsRustic, size: 'tall' },
  { id: 'p8', title: 'شاسی ساعت سفارشی', tag: 'دکور خانه', image: IMG.frameShop, size: 'regular' },
  { id: 'p9', title: 'برش و حکاکی لیزری', tag: 'پشت صحنه', image: IMG.laser, size: 'regular' },
  { id: 'p10', title: 'کلاه گلدوزی باشگاهی', tag: 'پوشاک تیمی', image: IMG.cap, size: 'wide' },
  { id: 'p11', title: 'ست لیوان مناسبتی', tag: 'هدیه‌ی مناسبتی', image: IMG.mugCat, size: 'regular' },
  { id: 'p12', title: 'قاب گالری خانگی', tag: 'دکور خانه', image: IMG.frame, size: 'regular' },
];
