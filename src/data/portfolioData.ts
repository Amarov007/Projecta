export type Lang = 'ar' | 'en';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  domain: string;
  url: string;
  category: 'webapp' | 'portfolio' | 'commerce' | 'portal';
  categoryLabel: { ar: string; en: string };
  platform: { ar: string; en: string };
  summary: { ar: string; en: string };
  description: { ar: string; en: string };
  stack: string[];
  embeddable: boolean;
  embedNote?: { ar: string; en: string };
  desktopImage: string;
  mobileImage: string;
}

export const ASSETS = {
  profileStudio: '/assets/aistudio/1796950742340_5fa1ea3f.jpg',
  dispersionArt: '/assets/aistudio/1796952480585_b27137f9.jpg',
  githubUrl: 'https://github.com/Amarov007',
  telegramUrl: 'https://t.me/Amarov007',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taskwave',
    index: '01',
    title: 'TASKWAVE',
    domain: 'taskwave-ten.vercel.app',
    url: 'https://taskwave-ten.vercel.app/',
    category: 'webapp',
    categoryLabel: { ar: 'Web App', en: 'Web App' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'منصة مهام مصغرة ومكافآت USDT.',
      en: 'Micro-tasks & USDT rewards web app.',
    },
    description: {
      ar: 'TaskWave — منصة المهام المصغرة ومكافآت العملات المشفرة، متجاوبة على الهاتف وسطح المكتب.',
      en: 'TaskWave — micro-tasks and crypto rewards web app on Vercel.',
    },
    stack: ['Web App', 'Vercel'],
    embeddable: true,
    desktopImage: '/assets/previews/taskwave-desktop.jpg',
    mobileImage: '/assets/previews/taskwave-mobile.jpg',
  },
  {
    id: 'amarix007',
    index: '02',
    title: 'AMARIX007',
    domain: 'amarix007.vercel.app',
    url: 'https://amarix007.vercel.app/',
    category: 'commerce',
    categoryLabel: { ar: 'Game Store', en: 'Game Store' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'متجر ألعاب حديث وعروض رقمية.',
      en: 'Next-Gen Game Store interface.',
    },
    description: {
      ar: 'AMARIX007 — Next-Gen Game Store بعرض واضح للألعاب والأقسام.',
      en: 'AMARIX007 — Next-Gen Game Store built for fast browsing across devices.',
    },
    stack: ['Game Store', 'Vercel'],
    embeddable: true,
    desktopImage: '/assets/previews/amarix-desktop.jpg',
    mobileImage: '/assets/previews/amarix-mobile.jpg',
  },
  {
    id: 'amaro-007',
    index: '03',
    title: 'AMARO-007',
    domain: 'amaro-007.vercel.app',
    url: 'https://amaro-007.vercel.app/',
    category: 'portfolio',
    categoryLabel: { ar: 'Partner Hub', en: 'Partner Hub' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'بوابة الشريك الرسمي مع BingX.',
      en: 'Official BingX Strategic Partner Hub.',
    },
    description: {
      ar: 'AMAROV007™ — Official BingX Strategic Partner Hub.',
      en: 'Official BingX Strategic Partner landing hub hosted on Vercel.',
    },
    stack: ['Landing', 'Vercel'],
    embeddable: true,
    desktopImage: '/assets/previews/amaro-desktop.jpg',
    mobileImage: '/assets/previews/amaro-mobile.jpg',
  },
  {
    id: 'bingx-amarov007',
    index: '04',
    title: 'BINGX-AMAROV007',
    domain: 'bingx-amarov007.blogspot.com',
    url: 'https://bingx-amarov007.blogspot.com/',
    category: 'portal',
    categoryLabel: { ar: 'Blogger', en: 'Blogger' },
    platform: { ar: 'Blogger', en: 'Blogger' },
    summary: {
      ar: 'بوابة شروحات بقالب Blogger مخصص.',
      en: 'Custom Blogger portal theme.',
    },
    description: {
      ar: 'قالب Blogger مخصص لتنظيم شروحات التداول والمقالات بوضوح.',
      en: 'Tailored Blogger template for structured guides and articles.',
    },
    stack: ['Blogger', 'SEO'],
    embeddable: true,
    desktopImage: '/assets/previews/bingx-desktop.jpg',
    mobileImage: '/assets/previews/bingx-mobile.jpg',
  },
  {
    id: 'remix-amar-x007',
    index: '05',
    title: 'REMIX AMAR X007',
    domain: 'remix-amar-x007.run.app',
    url: 'https://remix-amar-x007-3373-253209899559.europe-west2.run.app/',
    category: 'webapp',
    categoryLabel: { ar: 'Cloud App', en: 'Cloud App' },
    platform: { ar: 'Cloud Run', en: 'Cloud Run' },
    summary: {
      ar: 'تطبيق ويب سحابي على Cloud Run.',
      en: 'Cloud-hosted trading & automation app.',
    },
    description: {
      ar: 'تطبيق سحابي على Cloud Run (يفتح في تبويب جديد بسبب SAMEORIGIN).',
      en: 'Cloud Run app (opens in a new tab due to X-Frame-Options: SAMEORIGIN).',
    },
    stack: ['Cloud Run', 'Web App'],
    embeddable: false,
    embedNote: {
      ar: 'محجوب التضمين من الخادم (X-Frame-Options: SAMEORIGIN). اضغط Open للفتح مباشرة.',
      en: 'Framing restricted by X-Frame-Options: SAMEORIGIN. Click Open to visit live.',
    },
    desktopImage: '/assets/previews/remix-desktop.jpg',
    mobileImage: '/assets/previews/remix-mobile.jpg',
  },
  {
    id: 'amarix007-store',
    index: '06',
    title: 'AMARIX007 STORE',
    domain: 'amarix007.store',
    url: 'https://amarix007.store/',
    category: 'commerce',
    categoryLabel: { ar: 'Digital Store', en: 'Digital Store' },
    platform: { ar: '.store', en: '.store' },
    summary: {
      ar: 'متجر الأصول الرقمية والمنصات.',
      en: 'Digital assets online storefront.',
    },
    description: {
      ar: 'AMARIX007 | متجر الأصول الرقمية على نطاق amarix007.store.',
      en: 'AMARIX007 digital assets storefront live on amarix007.store.',
    },
    stack: ['E-Commerce', '.store'],
    embeddable: true,
    desktopImage: '/assets/previews/store-desktop.jpg',
    mobileImage: '/assets/previews/store-mobile.jpg',
  },
];

export const EXPERTISE_LIST = [
  {
    index: '01',
    title: { ar: 'مواقع WordPress', en: 'WordPress Websites' },
    desc: { ar: 'مواقع سريعة وسهلة التعديل والإدارة.', en: 'Fast, manageable WordPress sites.' },
    tag: 'WordPress',
  },
  {
    index: '02',
    title: { ar: 'المتاجر الإلكترونية', en: 'Online Stores' },
    desc: { ar: 'عرض منظم للمنتجات وسهولة الطلب.', en: 'Clean storefronts built for ordering.' },
    tag: 'E-Commerce',
  },
  {
    index: '03',
    title: { ar: 'تطبيقات الويب و Vercel', en: 'Web Apps & Vercel' },
    desc: { ar: 'واجهات حديثة جاهزة للرفع عبر GitHub.', en: 'Modern React & GitHub-to-Vercel apps.' },
    tag: 'Web Apps',
  },
  {
    index: '04',
    title: { ar: 'قوالب Blogger و SEO', en: 'Blogger & SEO' },
    desc: { ar: 'تخصيص قوالب وتهيئة لمحركات البحث.', en: 'Custom Blogger themes & search setup.' },
    tag: 'Blogger · SEO',
  },
];

export const PRICING_PLANS = [
  {
    id: 'basic',
    badge: 'BASIC',
    title: { ar: 'Landing / Portfolio', en: 'Landing or Portfolio' },
    price: '$75',
    features: {
      ar: ['One-page Landing أو Portfolio', 'تصميم متجاوب للجوال وسطح المكتب', 'روابط تواصل مباشرة'],
      en: ['One-page landing or portfolio site', 'Responsive mobile & desktop layout', 'Direct contact links'],
    },
    cta: { ar: 'Request this plan', en: 'Request this plan' },
  },
  {
    id: 'professional',
    badge: 'PROFESSIONAL',
    title: { ar: 'Business Site / Blogger', en: 'Business Site or Blogger' },
    price: '$200',
    features: {
      ar: ['Multi-page Business أو قالب Blogger', 'تهيئة أساسية SEO', 'Smooth Animations'],
      en: ['Multi-page site or custom Blogger theme', 'Basic SEO setup', 'Smooth animations'],
    },
    cta: { ar: 'Request this plan', en: 'Request this plan' },
  },
  {
    id: 'premium',
    badge: 'PREMIUM',
    title: { ar: 'Online Store / Web App', en: 'Online Store or Web App' },
    price: '$500',
    features: {
      ar: ['Online Store أو Web App', 'Admin Panel متكامل', 'Advanced 3D Effects'],
      en: ['Online store or web app', 'Admin panel included', 'Advanced 3D effects'],
    },
    cta: { ar: 'Request this plan', en: 'Request this plan' },
  },
];

export const FAQ_ITEMS = [
  {
    q: { ar: 'هل المشروع جاهز لـ GitHub و Vercel؟', en: 'Ready for GitHub & Vercel?' },
    a: { ar: 'نعم، مع ملف vercel.json وإعدادات جاهزة للنشر المباشر.', en: 'Yes, configured with vercel.json for one-click Vercel deploys.' },
  },
  {
    q: { ar: 'لماذا بعض المواقع تفتح خارجياً فقط؟', en: 'Why do some sites open in a new tab?' },
    a: { ar: 'بسبب سياسة الخادم X-Frame-Options: SAMEORIGIN مثل Remix Amar X007.', en: 'Servers with X-Frame-Options: SAMEORIGIN block framing, so Open launches the live site directly.' },
  },
  {
    q: { ar: 'هل الأسعار نهائية؟', en: 'Are prices fixed?' },
    a: { ar: 'الأسعار تبدأ من (Starting from) وتعتمد التكلفة النهائية على نطاق العمل.', en: 'Listed prices are starting-from estimates in USD; final cost depends on scope.' },
  },
];
