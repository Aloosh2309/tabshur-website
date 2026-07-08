import type { Locale, L } from "./types";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export function t(l: L | undefined, locale: Locale): string {
  if (!l) return "";
  return l[locale] || l.ar || l.en || "";
}

export const dict = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    work: { ar: "أعمالنا", en: "Our Work" },
    media: { ar: "الوسائط", en: "Media" },
    contact: { ar: "تواصل معنا", en: "Contact Us" },
  },
  sections: {
    services: { ar: "خدماتنا", en: "Our Services" },
    stats: { ar: "أرقامنا", en: "Our Numbers" },
    featured: { ar: "أعمال مختارة", en: "Selected Work" },
    clients: { ar: "عملاؤنا", en: "Our Clients" },
    allWork: { ar: "كل الأعمال", en: "All Work" },
    viewAll: { ar: "عرض كل الأعمال", en: "View all work" },
    viewProject: { ar: "عرض المشروع", en: "View project" },
    relatedNav: { ar: "مشاريع أخرى", en: "More projects" },
    prev: { ar: "السابق", en: "Previous" },
    next: { ar: "التالي", en: "Next" },
  },
  project: {
    client: { ar: "العميل", en: "Client" },
    location: { ar: "الموقع", en: "Location" },
    size: { ar: "حجم المشروع", en: "Project size" },
    duration: { ar: "المدة", en: "Duration" },
    services: { ar: "الخدمات المقدمة", en: "Services provided" },
    about: { ar: "عن المشروع", en: "About the project" },
    gallery: { ar: "معرض الصور", en: "Gallery" },
  },
  contact: {
    title: { ar: "لنرسم قصتك معًا", en: "Let's draw your story together" },
    subtitle: { ar: "أخبرنا عن مشروعك وسنعود إليك خلال يوم عمل.", en: "Tell us about your project and we'll get back to you within one business day." },
    name: { ar: "الاسم", en: "Name" },
    email: { ar: "البريد الإلكتروني", en: "Email" },
    phone: { ar: "رقم الجوال (اختياري)", en: "Phone (optional)" },
    subject: { ar: "الموضوع", en: "Subject" },
    message: { ar: "رسالتك", en: "Your message" },
    send: { ar: "أرسل الرسالة", en: "Send message" },
    sending: { ar: "جارٍ الإرسال…", en: "Sending…" },
    sent: { ar: "وصلتنا رسالتك، سنتواصل معك قريبًا.", en: "Your message has arrived. We'll be in touch soon." },
    error: { ar: "تعذّر الإرسال. تأكد من الحقول وحاول مجددًا.", en: "Couldn't send. Check the fields and try again." },
    required: { ar: "هذا الحقل مطلوب", en: "This field is required" },
    invalidEmail: { ar: "أدخل بريدًا إلكترونيًا صحيحًا", en: "Enter a valid email" },
    info: { ar: "معلومات التواصل", en: "Contact information" },
    follow: { ar: "تابعنا", en: "Follow us" },
  },
  media: {
    title: { ar: "الوسائط", en: "Media" },
    subtitle: { ar: "لقطات من فعالياتنا وحملاتنا وكواليس العمل.", en: "Highlights from our events, campaigns and behind the scenes." },
    empty: { ar: "لا توجد وسائط منشورة بعد.", en: "No media published yet." },
  },
  work: {
    title: { ar: "أعمالنا", en: "Our Work" },
    subtitle: { ar: "مشاريع رويناها بطبشورنا — من الفكرة إلى الأثر.", en: "Stories we drew with our chalk — from idea to impact." },
    all: { ar: "الكل", en: "All" },
    empty: { ar: "لا توجد مشاريع في هذا التصنيف بعد.", en: "No projects in this category yet." },
  },
  footer: {
    categories: { ar: "التصنيفات", en: "Categories" },
    sitemap: { ar: "خريطة الموقع", en: "Site Map" },
    contact: { ar: "تواصل", en: "Contact" },
    rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  },
} as const;
