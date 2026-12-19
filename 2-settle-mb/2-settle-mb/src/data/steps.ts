import type { Text } from '../lib/i18n';

export type Phase = 'before' | 'firstWeek' | 'firstMonth';
export const PHASES: Phase[] = ['before', 'firstWeek', 'firstMonth'];

export interface Step {
  id: string;
  phase: Phase;
  /** Days relative to the arrival date (negative = before arrival). */
  dueOffsetDays: number;
  title: Text;
  note: Text;
}

/**
 * General settlement steps for newcomers. Always check the official
 * government page for each step: rules and documents change.
 */
export const STEPS: Step[] = [
  {
    id: 'docs',
    phase: 'before',
    dueOffsetDays: -30,
    title: { en: 'Gather and translate key documents', fr: 'Rassembler et traduire les documents', ar: 'جمع الوثائق المهمة وترجمتها' },
    note: { en: 'Diplomas, work references, birth and marriage certificates, school records.', fr: 'Diplômes, attestations de travail, actes de naissance et de mariage, bulletins scolaires.', ar: 'الشهادات، وشهادات العمل، وعقود الميلاد والزواج، وملفات المدرسة.' },
  },
  {
    id: 'orientation',
    phase: 'before',
    dueOffsetDays: -21,
    title: { en: 'Attend a pre-arrival orientation', fr: 'Suivre une séance avant le départ', ar: 'حضور جلسة توجيه قبل الوصول' },
    note: { en: 'Free pre-arrival programs are funded by IRCC.', fr: "Des programmes gratuits sont financés par IRCC.", ar: 'برامج ما قبل الوصول مجانية وتمولها IRCC.' },
  },
  {
    id: 'customs',
    phase: 'before',
    dueOffsetDays: -7,
    title: { en: 'Prepare the list of goods to declare', fr: 'Préparer la liste des biens à déclarer', ar: 'تحضير قائمة الأغراض للتصريح الجمركي' },
    note: { en: 'Goods arriving later must be listed when you land.', fr: "Les biens qui arrivent plus tard doivent être déclarés à l'arrivée.", ar: 'الأغراض التي تصل لاحقًا يجب ذكرها عند الوصول.' },
  },
  {
    id: 'housing',
    phase: 'before',
    dueOffsetDays: -7,
    title: { en: 'Book temporary housing', fr: 'Réserver un logement temporaire', ar: 'حجز سكن مؤقت' },
    note: { en: 'For the first weeks, while you look for a lease.', fr: 'Pour les premières semaines, le temps de trouver un bail.', ar: 'للأسابيع الأولى إلى أن تجدوا سكنًا بعقد.' },
  },
  {
    id: 'sin',
    phase: 'firstWeek',
    dueOffsetDays: 3,
    title: { en: 'Apply for a Social Insurance Number', fr: "Demander un numéro d'assurance sociale", ar: 'طلب رقم التأمين الاجتماعي (SIN)' },
    note: { en: 'Needed to work and to receive government benefits.', fr: 'Nécessaire pour travailler et recevoir des prestations.', ar: 'ضروري للعمل وللحصول على المساعدات الحكومية.' },
  },
  {
    id: 'phone',
    phase: 'firstWeek',
    dueOffsetDays: 2,
    title: { en: 'Get a local phone plan', fr: 'Obtenir un forfait téléphonique', ar: 'الحصول على خط هاتف محلي' },
    note: { en: 'Employers and schools will need a Canadian number.', fr: 'Employeurs et écoles demanderont un numéro canadien.', ar: 'أصحاب العمل والمدارس سيطلبون رقمًا كنديًا.' },
  },
  {
    id: 'bank',
    phase: 'firstWeek',
    dueOffsetDays: 5,
    title: { en: 'Open a bank account', fr: 'Ouvrir un compte bancaire', ar: 'فتح حساب بنكي' },
    note: { en: 'Most banks have newcomer packages.', fr: 'La plupart des banques ont des offres pour nouveaux arrivants.', ar: 'معظم البنوك لديها عروض للقادمين الجدد.' },
  },
  {
    id: 'health',
    phase: 'firstWeek',
    dueOffsetDays: 7,
    title: { en: 'Register for provincial health coverage', fr: "S'inscrire à l'assurance maladie provinciale", ar: 'التسجيل في التأمين الصحي للمقاطعة' },
    note: { en: 'Register every family member.', fr: 'Inscrire chaque membre de la famille.', ar: 'سجّلوا كل فرد من العائلة.' },
  },
  {
    id: 'school',
    phase: 'firstMonth',
    dueOffsetDays: 10,
    title: { en: 'Enrol the children in school', fr: "Inscrire les enfants à l'école", ar: 'تسجيل الأطفال في المدرسة' },
    note: { en: 'Ask about French-language schools if you prefer them.', fr: "Renseignez-vous sur les écoles francophones si vous les préférez.", ar: 'اسألوا عن المدارس الفرنكوفونية إن كنتم تفضلونها.' },
  },
  {
    id: 'employment',
    phase: 'firstMonth',
    dueOffsetDays: 14,
    title: { en: 'Register with an employment service', fr: "S'inscrire à un service d'emploi", ar: 'التسجيل في خدمة توظيف' },
    note: { en: 'Free help with CVs, interviews and job matching.', fr: 'Aide gratuite pour le CV, les entrevues et le jumelage.', ar: 'مساعدة مجانية في السيرة والمقابلات والربط بأصحاب العمل.' },
  },
  {
    id: 'lease',
    phase: 'firstMonth',
    dueOffsetDays: 21,
    title: { en: 'Sign a long-term lease', fr: 'Signer un bail à long terme', ar: 'توقيع عقد إيجار طويل' },
    note: { en: 'Read your rights as a tenant before you sign.', fr: 'Lisez vos droits de locataire avant de signer.', ar: 'اقرأوا حقوقكم كمستأجرين قبل التوقيع.' },
  },
  {
    id: 'license',
    phase: 'firstMonth',
    dueOffsetDays: 30,
    title: { en: "Look into exchanging your driver's licence", fr: 'Se renseigner sur l\'échange du permis de conduire', ar: 'السؤال عن تبديل رخصة القيادة' },
    note: { en: 'Rules depend on the country that issued it.', fr: 'Les règles dépendent du pays qui l\'a délivré.', ar: 'القواعد تختلف حسب البلد الذي أصدرها.' },
  },
];
