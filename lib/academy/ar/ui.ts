// Till Academy: the interface in Arabic. Mirrors ../en/ui.ts key for key. Wording follows
// ./GLOSSARY.md: plain Modern Standard Arabic, imperatives to one person, digits 0-9.

import { ROLE_ORDER } from '../format'
import type { AcademyUi } from '../i18n'
import type { AcademyRole } from '../types'
import { levelLabelAr, levelNoteAr, roleLabelAr, roleNameAr, tagLabelsAr } from './labels'

interface Counted {
  one: string
  two: string
  /** 3 to 10: the plural. */
  few: string
  /** 11 to 99: the singular, in the accusative. */
  many: string
  /** 100, 101, 102: the singular. */
  round: string
}

/** A number with its noun. Arabic has its own forms for one and two, and the noun changes after 10. */
function counted(count: number, noun: Counted): string {
  if (count === 1) return noun.one
  if (count === 2) return noun.two
  const tail = count % 100
  if (count === 0 || (tail >= 3 && tail <= 10)) return `${count} ${noun.few}`
  if (tail >= 11) return `${count} ${noun.many}`
  return `${count} ${noun.round}`
}

const GUIDES: Counted = { one: 'دليل واحد', two: 'دليلان', few: 'أدلة', many: 'دليلًا', round: 'دليل' }
const STEPS: Counted = { one: 'خطوة واحدة', two: 'خطوتان', few: 'خطوات', many: 'خطوة', round: 'خطوة' }
const MINUTES: Counted = { one: 'دقيقة واحدة', two: 'دقيقتان', few: 'دقائق', many: 'دقيقة', round: 'دقيقة' }
const SECONDS: Counted = { one: 'ثانية واحدة', two: 'ثانيتان', few: 'ثوانٍ', many: 'ثانية', round: 'ثانية' }

const MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
]

// What the visitor typed can be Arabic or English. Isolating it keeps the quotation marks
// around it in place whichever direction it runs.
const isolate = (text: string) => `⁨${text}⁩`

const guideCount = (count: number) => counted(count, GUIDES)
const stepCount = (count: number) => counted(count, STEPS)

function byRoleOrder(roles: AcademyRole[]): AcademyRole[] {
  return ROLE_ORDER.filter((role) => roles.includes(role))
}

export const ar: AcademyUi = {
  locale: 'ar',
  dir: 'rtl',
  other: { locale: 'en', name: 'English' },
  comma: '، ',

  meta: {
    title: 'أكاديمية Till: طريقة استخدام Till CloudPOS',
    description:
      'فيديوهات قصيرة تشرح Till CloudPOS، ومع كل فيديو خطواته مكتوبة. استلم الطلبات، واستلم الدفع، وأدر طاولاتك، وأغلق ورديتك.',
    ogTitle: 'أكاديمية Till',
    ogDescription: 'فيديوهات قصيرة تشرح Till CloudPOS، ومع كل فيديو خطواته مكتوبة.',
    siteName: 'أكاديمية Till',
    ogLocale: 'ar_AE',
    guideTitle: (title) => `${title} | أكاديمية Till`,
  },

  header: {
    skip: 'انتقل إلى الأدلة',
    brand: 'الأكاديمية',
    brandLabel: 'أكاديمية Till، كل الأدلة',
    navLabel: 'الأكاديمية',
    website: 'موقع Till',
    viewedOf: (done, total) => `شاهدت ${done} من ${total}`,
    guides: (total) => guideCount(total),
  },

  footer: {
    title: 'أكاديمية Till',
    note: 'فيديوهات وأدلة مكتوبة لنظام Till CloudPOS. علامات المشاهدة محفوظة في هذا المتصفح، على هذا الجهاز، ولا تُرسل إلى Till.',
    allGuides: 'كل الأدلة',
    knowledgeBase: 'قاعدة المعرفة',
    contact: 'تواصل معنا',
    website: 'موقع Till',
  },

  home: {
    title: 'أكاديمية Till',
    lead: 'فيديوهات قصيرة تعرض كل مهمة على Till CloudPOS، والخطوات مكتوبة تحتها.',
    leadMore: (guides) => ` شاهد واحدًا عند الحاجة، أو أكملها كلها وعددها ${guides}.`,
    facts: (guides, minutes) => `${guideCount(guides)} · ${counted(minutes, MINUTES)} من الفيديو · بدون صوت`,
  },

  progress: {
    label: 'تقدّمك',
    toView: (total) => `${guideCount(total)} للمشاهدة`,
    allViewed: (total) => `شاهدت كل الأدلة وعددها ${total}`,
    viewedOf: (done, total) => `شاهدت ${done} من ${total}`,
    meterLabel: (done, total) => `شاهدت ${done} من ${guideCount(total)}`,
    meterIdle: (total) => guideCount(total),
    startAgain: 'ابدأ من جديد',
    reset: 'أعد الضبط',
    doneText: 'شاهدت كل الأدلة. ستبقى هنا لتعود إليها عندما تحتاج إلى مراجعة خطوة.',
    startHere: 'ابدأ من هنا',
    nextForYou: 'التالي لك',
    notSaved: 'هذا المتصفح لا يحفظ علامات المشاهدة. ستُمسح عند إغلاق الصفحة.',
    confirm: 'هل تريد مسح علامات المشاهدة على هذا الجهاز؟',
    clear: 'امسح العلامات',
    keep: 'أبقِها',
  },

  library: {
    search: 'ابحث في الأدلة',
    clearSearch: 'امسح البحث',
    filters: 'التصفية',
    filtersOn: (count) => `التصفية (${count})`,
    topic: 'الموضوع',
    allTopics: 'كل المواضيع',
    role: 'الدور',
    allRoles: 'كل الأدوار',
    level: 'المستوى',
    allLevels: 'كل المستويات',
    viewedOrNot: 'حالة المشاهدة',
    yourProgress: 'تقدّمك',
    notViewed: 'لم تُشاهد',
    viewed: 'تمت مشاهدتها',
    tags: 'الوسوم',
    countSuffix: ' من الأدلة',
    statusAll: (total) => `${guideCount(total)}، بترتيب تعلّمها`,
    statusFiltered: (hits, total, query) =>
      `${hits} من ${guideCount(total)}${query ? ` لعبارة «${isolate(query)}»` : ''}`,
    linkCopied: 'تم نسخ الرابط',
    copyFailed: 'انسخ العنوان من المتصفح',
    copyLink: 'انسخ رابط هذه القائمة',
    clearAll: 'امسح الكل',
    emptyTitle: 'لا توجد أدلة مطابقة',
    emptyQuery: (query, withFilters) =>
      `لا شيء يطابق «${isolate(query)}»${withFilters ? ' مع خيارات التصفية التي اخترتها' : ''}. جرّب كلمة واحدة بسيطة، مثل استرداد أو تقسيم أو طاولة.`,
    emptyTodo: 'شاهدت كل الأدلة في هذه القائمة.',
    emptyFilters: 'لا يوجد دليل يطابق كل خيارات التصفية التي اخترتها. احذف خيارًا لترى المزيد.',
    searchAll: 'ابحث في كل الأدلة',
    showAll: (total) => `اعرض كل الأدلة (${total})`,
    searchResults: 'نتائج البحث',
  },

  row: {
    step: (number) => `الخطوة ${number}: `,
    tagged: 'الوسم: ',
    viewed: 'تمت المشاهدة',
    notViewed: 'لم تُشاهد بعد',
  },

  guide: {
    breadcrumb: 'مسار الصفحة',
    home: 'الأكاديمية',
    about: 'عن هذه المهمة',
    goodToKnow: 'معلومات مفيدة',
    troubleshooting: 'إذا حدثت مشكلة',
    details: 'التفاصيل',
    topic: 'الموضوع',
    forWhom: 'لمن',
    level: 'المستوى',
    levelJoin: '. ',
    video: 'الفيديو',
    videoFacts: '، بدون صوت، والشرح مكتوب على الشاشة بالإنجليزية',
    lastChecked: 'آخر مراجعة',
    checkedAgainst: '، على Till CloudPOS',
    tags: 'الوسوم',
    related: 'أدلة ذات صلة',
    more: 'أدلة أخرى',
    pager: (direction, topic, sameTopic) => {
      const word = direction === 'previous' ? 'السابق' : 'التالي'
      return sameTopic ? `${word} في «${topic}»` : `الموضوع ${word}: ${topic}`
    },
    viewed: 'تمت المشاهدة',
    markViewed: 'ضع علامة «تمت المشاهدة»',
  },

  player: {
    videoLabel: (title) => `فيديو: ${title}. بدون صوت.`,
    videoNote: 'الفيديو يعرض Till بالواجهة الإنجليزية، والشرح على الشاشة بالإنجليزية.',
    error: 'لم يتم تحميل الفيديو. تحقق من الاتصال وحاول مرة أخرى. الخطوات المكتوبة تشرح المهمة نفسها.',
    retry: 'حاول مرة أخرى',
    back: 'ارجع خطوة واحدة',
    forward: 'تقدّم خطوة واحدة',
    marked: 'وُضعت علامة «تمت المشاهدة»',
    next: 'التالي: ',
    last: 'كان هذا آخر دليل',
    stepOf: (number, total) => `الخطوة ${number} من ${total}`,
    idle: (steps) => `${stepCount(steps)} · بدون صوت`,
    first: 'أولًا: ',
    steps: 'الخطوات',
    hint: 'اضغط على خطوة لتشغيل الفيديو من تلك النقطة.',
    stepPrefix: (number) => `الخطوة ${number}: `,
    playsFrom: 'يبدأ من ',
  },

  roleLabel: roleLabelAr,
  levelLabel: levelLabelAr,
  levelNote: levelNoteAr,
  tagLabel: (tag) => tagLabelsAr[tag] ?? tag.replace(/-/g, ' '),

  listRoles: (roles) =>
    byRoleOrder(roles)
      .map((role) => roleLabelAr[role])
      .join('، '),

  // "للكاشير والنادل": the preposition joins the first name, and every later name takes "و".
  forRoles: (roles) => {
    const names = byRoleOrder(roles).map((role) => roleNameAr[role])
    if (names.length === 0) return 'للجميع'
    const [first, ...rest] = names
    const joined = first.startsWith('ال') ? `لل${first.slice(2)}` : `ل${first}`
    return [joined, ...rest.map((name) => `و${name}`)].join(' ')
  },

  guideCount,
  stepCount,
  formatMinutes: (seconds) => counted(Math.max(1, Math.round(seconds / 60)), MINUTES),

  spokenLength: (seconds) => {
    const whole = Math.round(seconds)
    const minutes = Math.floor(whole / 60)
    const rest = whole % 60
    const parts: string[] = []
    if (minutes > 0) parts.push(counted(minutes, MINUTES))
    if (rest > 0 || minutes === 0) parts.push(counted(rest, SECONDS))
    return parts.join(' و')
  },

  formatDate: (iso) => {
    const [year, month, day] = iso.split('-').map(Number)
    if (!year || !month || !day) return iso
    return `${day} ${MONTHS[month - 1]} ${year}`
  },
}
