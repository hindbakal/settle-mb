export type Lang = 'en' | 'fr' | 'ar';
export const LANGS: Lang[] = ['en', 'fr', 'ar'];

/** A piece of text in every language the app supports. */
export type Text = Record<Lang, string>;

export function isRTL(lang: Lang): boolean {
  return lang === 'ar';
}

/** Returns the text in the requested language, falling back to English. */
export function tr(text: Partial<Text>, lang: Lang): string {
  return text[lang] || text.en || '';
}

export const UI = {
  title: { en: 'Settle in Manitoba', fr: "S'installer au Manitoba", ar: 'الاستقرار في مانيتوبا' },
  arrival: { en: 'Arrival date', fr: "Date d'arrivée", ar: 'تاريخ الوصول' },
  arrivalHint: { en: 'YYYY-MM-DD', fr: 'AAAA-MM-JJ', ar: 'سنة-شهر-يوم' },
  invalidDate: { en: 'Use the format YYYY-MM-DD', fr: 'Utilisez le format AAAA-MM-JJ', ar: 'اكتب التاريخ بهذا الشكل 2027-03-15' },
  done: { en: 'done', fr: 'terminées', ar: 'منجزة' },
  overdue: { en: 'Overdue', fr: 'En retard', ar: 'متأخرة' },
  due: { en: 'Due', fr: 'Échéance', ar: 'الموعد' },
  reset: { en: 'Reset progress', fr: 'Réinitialiser', ar: 'إعادة البدء' },
  phases: {
    before: { en: 'Before you leave', fr: 'Avant le départ', ar: 'قبل السفر' },
    firstWeek: { en: 'First week', fr: 'Première semaine', ar: 'الأسبوع الأول' },
    firstMonth: { en: 'First month', fr: 'Premier mois', ar: 'الشهر الأول' },
  },
} satisfies Record<string, Text | Record<string, Text>>;
